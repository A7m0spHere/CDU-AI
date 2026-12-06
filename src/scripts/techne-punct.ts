/**
 * 全站标点 → 小计姬表情（**仅「小计姬」主题可见**）。
 *
 * 为什么放在运行时，而不是 Markdown 插件里：
 * 1. 要覆盖整站——手写 Astro 页面、首页模块、卡片摘要都算，插件只能管 Markdown；
 * 2. 要跟着主题开关——构建期换掉的标点，用户切到别的主题也收不回来。
 *
 * 将标点保留为内联文字，小计姬主题用 CSS 背景显示表情。
 * 浏览器查找、复制和辅助技术仍然可以读取原标点。
 *
 * 边界：代码块、行内代码、表单控件、主题菜单与搜索弹层、装饰层都跳过——
 * 那里出现头像会干扰阅读或操作。新增内容（搜索结果是运行时渲染的）由
 * MutationObserver 补扫，跳过自己插入的 `.punct`，不会递归。
 */
import {
  TECHNE_PUNCT_STICKERS,
  TECHNE_STICKERS,
  TECHNE_STICKER_DIR,
} from '../data/techne-stickers.mjs';

const PUNCT_CHARS = new Set<string>(Object.keys(TECHNE_PUNCT_STICKERS));

/* 这些标签内部是代码、表单值或非 HTML 文本，一律不碰。
   必须按「祖先」判断而不是直接父元素：代码块经语法高亮后，
   文本节点往往落在 <pre><code><span>…</span> 的深层 span 里。 */
const SKIP_TAGS = [
  'pre',
  'code',
  'kbd',
  'samp',
  'script',
  'style',
  'noscript',
  'template',
  'textarea',
  'select',
  'option',
  'svg',
  'math',
].join(',');

/* 交互浮层与装饰层：菜单、搜索、底栏、胶片带、彩蛋遮罩里塞头像会干扰操作。
   `.punct` 也在其中——用来跳过自己插入的节点，避免 MutationObserver 自激。 */
const SKIP_SELECTOR = [
  SKIP_TAGS,
  '.punct',
  '.sticker',
  '[data-no-punct]',
  '[data-theme-picker]',
  '[data-search-dialog]',
  '[data-mobile-menu]',
  '[data-mobile-dock]',
  '.skip-link',
  '.techne-marquee',
  '[aria-hidden="true"]',
].join(',');

type PunctChar = keyof typeof TECHNE_PUNCT_STICKERS;

function makePunct(char: string): HTMLElement | null {
  const key = TECHNE_PUNCT_STICKERS[char as PunctChar];
  const sticker = TECHNE_STICKERS[key as keyof typeof TECHNE_STICKERS];
  if (!sticker) return null;

  const wrap = document.createElement('span');
  wrap.className = 'punct';
  wrap.dataset.punct = char;
  wrap.textContent = char;
  wrap.style.setProperty('--punct-image', `url(${TECHNE_STICKER_DIR}${sticker.file})`);
  return wrap;
}

/** 把一个文本节点里的标点拆出来；没有可替换内容返回 false */
function wrapPunct(node: Text): boolean {
  const value = node.nodeValue ?? '';
  if (!value) return false;

  const fragment = document.createDocumentFragment();
  let last = 0;
  let changed = false;

  for (let i = 0; i < value.length; i += 1) {
    const char = value[i];
    if (!PUNCT_CHARS.has(char)) continue;
    const wrap = makePunct(char);
    if (!wrap) continue;
    if (i > last) fragment.append(value.slice(last, i));
    fragment.append(wrap);
    last = i + 1;
    changed = true;
  }

  if (!changed) return false;
  if (last < value.length) fragment.append(value.slice(last));
  node.replaceWith(fragment);
  return true;
}

function scan(root: Element | DocumentFragment): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const value = (node as Text).nodeValue;
      if (!value) return NodeFilter.FILTER_REJECT;

      const parent = (node as Text).parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      // SKIP_SELECTOR 同时包含标签名与浮层选择器，一次祖先查找即可覆盖
      if (parent.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;

      for (let i = 0; i < value.length; i += 1) {
        if (PUNCT_CHARS.has(value[i])) return NodeFilter.FILTER_ACCEPT;
      }
      return NodeFilter.FILTER_REJECT;
    },
  });

  /* 先收集再改：边遍历边替换会让 TreeWalker 错过后续兄弟节点 */
  const targets: Text[] = [];
  while (walker.nextNode()) targets.push(walker.currentNode as Text);
  for (const node of targets) wrapPunct(node);
}

/* 只有「小计姬」主题（html[data-bg-scene='techne']）才渲染表情，
   其余主题里替换标点不会有任何可见结果，只会白付 DOM 与布局成本。
   所以扫描与 observer 都按当前主题懒启动，切走时断开。 */
let scanning = false;
let observer: MutationObserver | null = null;

function isTechneScene(): boolean {
  return document.documentElement.dataset.bgScene === 'techne';
}

function startScanning(): void {
  if (scanning) return;
  scanning = true;
  scan(document.body);

  observer = new MutationObserver((records) => {
    const roots = new Set<Element>();
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        const element = node as Element;
        // 自己插入的标点容器会触发回调，closest('.punct') 命中后直接跳过
        if (element.closest(SKIP_SELECTOR)) continue;
        roots.add(element);
      }
    }
    for (const element of roots) scan(element);
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

function stopScanning(): void {
  scanning = false;
  observer?.disconnect();
  observer = null;
}

/** 主题切换会改写 <html data-bg-scene>，这里跟随启用/停用 */
function sync(): void {
  if (isTechneScene()) startScanning();
  else stopScanning();
}

function boot(): void {
  sync();
  /* 已替换的 .punct 在其他主题下按普通标点显示（样式只在 techne 下生效），
     不必回滚；重新进入小计姬主题时补扫新增节点即可（.punct 本身被跳过）。 */
  new MutationObserver(sync).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-bg-scene'],
  });
}

if (document.body) {
  boot();
} else {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
}
