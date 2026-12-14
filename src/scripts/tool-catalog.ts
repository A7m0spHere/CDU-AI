import { initToolLibrary } from './tool-library';
import { initFilter } from './filter';

interface CatalogGroupView {
  key: string;
  toolIds: string[];
  collapsedIds: string[];
}
interface CatalogView {
  id: string;
  categories: { id: string; groups: CatalogGroupView[] }[];
}

const CARD_INERT_SELECTORS = '.tool-card__identity, .tool-card__details, .tool-card__foot';

function syncSheetMark(card: HTMLElement, sheetMark: HTMLElement): void {
  const cardMark = card.querySelector<HTMLElement>('.tool-mark');
  if (!cardMark) return;
  sheetMark.className = cardMark.className;
  const clones = Array.from(cardMark.children).map((child) => {
    const node = child.cloneNode(true) as HTMLElement;
    if (node instanceof HTMLImageElement) node.loading = 'eager';
    return node;
  });
  sheetMark.replaceChildren(...clones);
}

/** 移动现有卡片，保留链接、详情状态和主题样式；手机端切换为 App 网格与底部抽屉。 */
export function initToolCatalog(): void {
  const root = document.querySelector<HTMLElement>('[data-tool-catalog]');
  const configuration = root?.querySelector<HTMLScriptElement>('[data-catalog-config]');
  if (!root || !configuration) return;

  const config = JSON.parse(configuration.textContent ?? '{}') as {
    views: Record<string, CatalogView>;
    categoryNames: Record<string, string>;
    aliases: Record<string, string>;
  };

  const cards = new Map(
    Array.from(root.querySelectorAll<HTMLElement>('[data-filter-card]')).map((card) => [card.dataset.toolId!, card]),
  );
  const targets = new Map(
    Array.from(root.querySelectorAll<HTMLElement>('[data-catalog-target]')).map((target) => [
      target.dataset.catalogTarget!,
      target,
    ]),
  );
  const pool = root.querySelector<HTMLElement>('[data-catalog-pool]')!;
  const results = root.querySelector<HTMLElement>('[data-catalog-results]')!;

  const sheet = root.querySelector<HTMLDialogElement>('[data-tool-sheet]');
  const sheetMark = sheet?.querySelector<HTMLElement>('[data-sheet-mark]') ?? null;
  const sheetTitle = sheet?.querySelector<HTMLElement>('[data-sheet-title]') ?? null;
  const sheetSub = sheet?.querySelector<HTMLElement>('[data-sheet-sub]') ?? null;
  const sheetCategory = sheet?.querySelector<HTMLElement>('[data-sheet-category]') ?? null;
  const sheetSummary = sheet?.querySelector<HTMLElement>('[data-sheet-summary]') ?? null;
  const sheetDescription = sheet?.querySelector<HTMLElement>('[data-sheet-description]') ?? null;
  const sheetBestWrap = sheet?.querySelector<HTMLElement>('[data-sheet-best-wrap]') ?? null;
  const sheetBest = sheet?.querySelector<HTMLElement>('[data-sheet-best]') ?? null;
  const sheetTags = sheet?.querySelector<HTMLElement>('[data-sheet-tags]') ?? null;
  const sheetCautionWrap = sheet?.querySelector<HTMLElement>('[data-sheet-caution-wrap]') ?? null;
  const sheetCaution = sheet?.querySelector<HTMLElement>('[data-sheet-caution]') ?? null;
  const sheetVerify = sheet?.querySelector<HTMLElement>('[data-sheet-verify]') ?? null;
  const sheetUrl = sheet?.querySelector<HTMLAnchorElement>('[data-sheet-url]') ?? null;
  const sheetRepo = sheet?.querySelector<HTMLAnchorElement>('[data-sheet-repo]') ?? null;
  const sheetClose = sheet?.querySelector<HTMLButtonElement>('[data-sheet-close]') ?? null;
  const sheetBody = sheet?.querySelector<HTMLElement>('[data-sheet-body]') ?? null;
  const sheetHandle = sheet?.querySelector<HTMLElement>('.tool-sheet__handle') ?? null;
  const sheetHead = sheet?.querySelector<HTMLElement>('.tool-sheet__head') ?? null;

  const mobile = window.matchMedia('(max-width: 760px)');
  const desktop = window.matchMedia('(min-width: 1021px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let currentView = '';
  let printing = false;
  let lastTrigger: HTMLButtonElement | null = null;
  let closeTimer = 0;

  const isMobileAppMode = () => mobile.matches && !printing;

  const resetSheetMotion = () => {
    if (!sheet) return;
    sheet.classList.remove('is-dragging');
    sheet.style.transform = '';
    sheet.style.transition = '';
  };

  const closeSheet = (immediate = false) => {
    if (!sheet?.open) return;
    window.clearTimeout(closeTimer);
    resetSheetMotion();
    if (immediate || reducedMotion.matches) {
      sheet.classList.remove('is-closing');
      delete sheet.dataset.closing;
      sheet.close();
      return;
    }
    if (sheet.dataset.closing === 'true') return;
    sheet.dataset.closing = 'true';
    sheet.classList.add('is-closing');
    const finish = () => {
      window.clearTimeout(closeTimer);
      resetSheetMotion();
      sheet.classList.remove('is-closing');
      delete sheet.dataset.closing;
      if (sheet.open) sheet.close();
    };
    sheet.addEventListener('animationend', finish, { once: true });
    closeTimer = window.setTimeout(finish, 180);
  };

  const syncCardMode = () => {
    const appMode = isMobileAppMode();
    if (appMode) root.dataset.mobileAppGrid = 'true';
    else delete root.dataset.mobileAppGrid;

    if (!appMode && sheet?.open) closeSheet(true);

    cards.forEach((card) => {
      const tile = card.querySelector<HTMLButtonElement>('[data-tool-tile]');
      if (tile) tile.hidden = !appMode;
      card.querySelectorAll<HTMLElement>(CARD_INERT_SELECTORS).forEach((section) => {
        section.inert = appMode;
        if (appMode) section.setAttribute('aria-hidden', 'true');
        else section.removeAttribute('aria-hidden');
      });
    });
  };

  const openSheet = (card: HTMLElement, trigger: HTMLButtonElement) => {
    if (!sheet || !sheetTitle) return;
    lastTrigger = trigger;
    sheet.dataset.currentTool = card.dataset.toolId;
    sheet.querySelector('[data-sheet-save]')?.setAttribute('aria-pressed',
      card.querySelector('[data-save]')?.getAttribute('aria-pressed') ?? 'false');

    if (sheetMark) syncSheetMark(card, sheetMark);

    const name = card.querySelector<HTMLElement>('.tool-card__identity h3 a, .tool-card__identity h4 a')?.textContent?.trim() ?? '';
    const sub = card.querySelector<HTMLElement>('.tool-card__identity p')?.textContent?.trim() ?? '';
    const category = card.querySelector<HTMLElement>('[data-tool-category-label]')?.textContent?.trim() ?? '';
    const summary = card.querySelector<HTMLElement>('.tool-card__summary')?.textContent?.trim() ?? '';
    const description = card.querySelector<HTMLElement>('.tool-card__description')?.textContent?.trim() ?? '';
    const bestFor = card.dataset.bestFor?.trim() ?? '';
    const caution = card.querySelector<HTMLElement>('.tool-card__caution')?.textContent?.trim() ?? '';
    const verify = card.querySelector<HTMLElement>('.tool-card__verify');
    const primaryLink = card.querySelector<HTMLAnchorElement>('.tool-card__foot .link-arrow');
    const repoLink = card.querySelector<HTMLAnchorElement>('.tool-card__foot .tool-card__repo');

    sheetTitle.textContent = name;
    if (sheetSub) sheetSub.textContent = sub;
    if (sheetCategory) sheetCategory.textContent = category;
    if (sheetSummary) sheetSummary.textContent = summary;
    if (sheetDescription) sheetDescription.textContent = description;

    if (sheetBestWrap && sheetBest) {
      sheetBestWrap.hidden = !bestFor;
      sheetBest.textContent = bestFor;
    }

    if (sheetTags) {
      const tagNodes = Array.from(card.querySelectorAll<HTMLElement>('.tool-card__details .tag-list .tag')).map((tag) =>
        tag.cloneNode(true),
      );
      sheetTags.replaceChildren(...tagNodes);
      sheetTags.hidden = tagNodes.length === 0;
    }

    if (sheetCautionWrap && sheetCaution) {
      sheetCautionWrap.hidden = !caution;
      sheetCaution.textContent = caution;
    }

    if (sheetVerify) {
      if (verify) sheetVerify.replaceChildren(...Array.from(verify.childNodes).map((node) => node.cloneNode(true)));
      else sheetVerify.replaceChildren();
    }

    if (sheetUrl) {
      sheetUrl.hidden = !primaryLink;
      if (primaryLink) sheetUrl.href = primaryLink.href;
      else sheetUrl.removeAttribute('href');
    }

    if (sheetRepo) {
      sheetRepo.hidden = !repoLink;
      if (repoLink) sheetRepo.href = repoLink.href;
      else sheetRepo.removeAttribute('href');
    }

    window.clearTimeout(closeTimer);
    resetSheetMotion();
    sheet.classList.remove('is-closing');
    delete sheet.dataset.closing;

    if (!sheet.open) sheet.showModal();
    if (sheetBody) sheetBody.scrollTop = 0;
    sheetClose?.focus({ preventScroll: true });
  };

  root.addEventListener('click', (event) => {
    const trigger = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-tool-tile]');
    if (!trigger || !isMobileAppMode()) return;
    const card = trigger.closest<HTMLElement>('[data-filter-card]');
    if (card) openSheet(card, trigger);
  });

  sheetClose?.addEventListener('click', () => closeSheet());
  sheet?.addEventListener('click', (event) => {
    if (event.target === sheet) closeSheet();
  });
  sheet?.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeSheet();
  });
  sheet?.addEventListener('close', () => {
    window.clearTimeout(closeTimer);
    resetSheetMotion();
    sheet.classList.remove('is-closing');
    delete sheet.dataset.closing;
    if (lastTrigger?.getClientRects().length) {
      lastTrigger.focus({ preventScroll: true });
    } else if (root.dataset.library) {
      root.querySelector<HTMLButtonElement>('[data-library] [aria-pressed="true"]')?.focus();
    }
    lastTrigger = null;
  });

  if (sheet) {
    let dragActive = false;
    let dragging = false;
    let fromBody = false;
    let startX = 0;
    let startY = 0;
    let lastDy = 0;
    let lastTime = 0;
    let velocity = 0;

    const stopDragTracking = () => {
      dragActive = false;
      dragging = false;
      fromBody = false;
      sheet.classList.remove('is-dragging');
    };

    sheet.addEventListener(
      'touchstart',
      (event) => {
        if (!sheet.open || event.touches.length !== 1 || sheet.dataset.closing === 'true') return;
        const target = event.target as HTMLElement | null;
        if (!target) return;

        const inHandle = Boolean(sheetHandle?.contains(target));
        const inHead = Boolean(sheetHead?.contains(target) && !target.closest('[data-sheet-close], button, a'));
        const inBody = Boolean(sheetBody?.contains(target) && (sheetBody?.scrollTop ?? 0) <= 0);
        if (!inHandle && !inHead && !inBody) return;

        const touch = event.touches[0];
        dragActive = true;
        dragging = false;
        fromBody = inBody && !inHandle && !inHead;
        startX = touch.clientX;
        startY = touch.clientY;
        lastDy = 0;
        lastTime = performance.now();
        velocity = 0;
        sheet.style.transition = '';
      },
      { passive: true },
    );

    sheet.addEventListener(
      'touchmove',
      (event) => {
        if (!dragActive || event.touches.length !== 1) return;
        const touch = event.touches[0];
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;

        if (!dragging) {
          if (fromBody && (sheetBody?.scrollTop ?? 0) > 0) {
            stopDragTracking();
            return;
          }
          if (dy < -6 || Math.abs(dx) > Math.max(12, dy)) {
            stopDragTracking();
            return;
          }
          if (dy > 8 && dy > Math.abs(dx) * 1.2) {
            dragging = true;
            sheet.classList.add('is-dragging');
          } else {
            return;
          }
        }

        event.preventDefault();
        const now = performance.now();
        const nextDy = Math.max(0, dy);
        const dt = now - lastTime;
        if (dt > 0) velocity = (nextDy - lastDy) / dt;
        lastDy = nextDy;
        lastTime = now;
        if (!reducedMotion.matches) {
          sheet.style.transform = `translateY(${lastDy}px)`;
        }
      },
      { passive: false },
    );

    const endTouch = (event: TouchEvent) => {
      if (!dragActive) return;
      const wasDragging = dragging;
      stopDragTracking();
      if (!wasDragging) return;

      if (event.type === 'touchend' && (lastDy >= 80 || (lastDy >= 36 && velocity >= 0.45))) {
        closeSheet(true);
        return;
      }

      if (reducedMotion.matches) {
        sheet.style.transform = '';
        sheet.style.transition = '';
        return;
      }

      sheet.style.transition = 'transform 160ms var(--ease-out)';
      sheet.style.transform = 'translateY(0)';
      window.setTimeout(() => {
        if (!dragging && sheet.open && sheet.dataset.closing !== 'true') {
          sheet.style.transform = '';
          sheet.style.transition = '';
        }
      }, 170);
    };

    sheet.addEventListener('touchend', endTouch, { passive: true });
    sheet.addEventListener('touchcancel', endTouch, { passive: true });
  }

  const library = initToolLibrary(root, cards, config.categoryNames);
  const sidebar = root.querySelector<HTMLElement>('.catalog-sidebar')!;
  const switchList = root.querySelector<HTMLButtonElement>('[data-switch-list]')!;
  const categories = root.querySelector<HTMLButtonElement>('[data-show-categories]')!;
  const topButton = root.querySelector<HTMLButtonElement>('[data-catalog-top]')!;
  const strip = sidebar.querySelector<HTMLElement>('.filter-chips')!;
  const revealCategory = () => {
    if (!mobile.matches || sidebar.classList.contains('is-expanded')) return;
    const active = strip.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!active) return;
    const bounds = strip.getBoundingClientRect();
    const chip = active.getBoundingClientRect();
    if (chip.left < bounds.left || chip.right > bounds.right) {
      strip.scrollLeft += chip.left - bounds.left - (bounds.width - chip.width) / 2;
    }
  };
  const setExpanded = (open: boolean) => {
    categories.setAttribute('aria-expanded', String(open));
    sidebar.classList.toggle('is-expanded', open);
    if (!open) revealCategory();
    else if (sidebar.getBoundingClientRect().bottom > innerHeight - 80) {
      sidebar.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  };
  categories.hidden = switchList.hidden = false;
  categories.addEventListener('click', () => setExpanded(categories.getAttribute('aria-expanded') !== 'true'));
  sidebar.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sidebar.classList.contains('is-expanded')) {
      setExpanded(false);
      categories.focus();
    }
  });
  switchList.addEventListener('click', () => {
    const list = root.classList.toggle('is-list');
    switchList.textContent = list ? '图标' : '列表';
    switchList.setAttribute('aria-label', '切换为' + switchList.textContent);
    sidebar.scrollIntoView({ block: 'nearest' });
  });
  let previousY = window.scrollY;
  const updateBar = () => {
    const y = window.scrollY;
    topButton.hidden = !mobile.matches || y < innerHeight * 1.5;
    if (Math.abs(y - previousY) < 5) return;
    sidebar.classList.toggle('is-recalled', mobile.matches && y < previousY);
    previousY = y;
  };
  window.addEventListener('scroll', updateBar, { passive: true });
  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    categories.focus({ preventScroll: true });
  });
  const filter = initFilter({
    customMatch: (card, category) => library.idsFor(category)?.includes(card.dataset.toolId!),
    searchWithinCategory: true,
    categoryAliases: config.aliases,
    beforeApply: ({ category }) => {
      if (printing) return;
      if (category === currentView && !root.dataset.library) return;
      currentView = category;
      if (library.show(category)) {
        root.dataset.library = category;
        return;
      }
      delete root.dataset.library;
      const view = config.views[category] ?? config.views.all;
      const assigned = new Set<string>();
      for (const categoryView of view.categories) {
        for (const group of categoryView.groups) {
          const collapsed = new Set(group.collapsedIds);
          for (const id of group.toolIds) {
            const card = cards.get(id);
            const isCollapsed = collapsed.has(id);
            const target = targets.get(`${group.key}${isCollapsed ? '-more' : ''}`);
            if (!card || !target) continue;
            target.append(card);
            if (isCollapsed) card.dataset.collapsed = 'true';
            else delete card.dataset.collapsed;
            const label = card.querySelector<HTMLElement>('[data-tool-category-label]');
            if (label) {
              label.textContent =
                config.categoryNames[category === 'all' ? card.dataset.primaryCategory! : category] ?? '';
            }
            assigned.add(id);
          }
        }
      }
      cards.forEach((card, id) => {
        if (!assigned.has(id)) pool.append(card);
      });
    },
    afterApply: ({ reason, category }) => {
      if (category !== 'all') root.dataset.singleCategory = 'true';
      else delete root.dataset.singleCategory;
      if (reason !== 'filter') revealCategory();
      if (reason === 'filter') {
        root.querySelector('[data-located]')?.removeAttribute('data-located');
        setExpanded(false);
        if (mobile.matches && window.scrollY > root.offsetTop) {
          root.scrollIntoView({ block: 'start', behavior: 'instant' });
        }
      }
      if (reason === 'filter' && desktop.matches && !printing) {
        results.scrollIntoView({ block: 'start', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      }
    },
  });

  library.bind(() => filter?.refresh());
  syncCardMode();
  const requested = new URLSearchParams(location.search).get('tool');
  const target = requested && cards.get(requested);
  if (target && !target.hidden) {
    const collapse = target.closest<HTMLDetailsElement>('details[data-collapse]');
    if (collapse && !collapse.open) collapse.open = true;
    if (target.getClientRects().length) {
      target.dataset.located = 'true';
      target.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (isMobileAppMode()) openSheet(target, target.querySelector<HTMLButtonElement>('[data-tool-tile]')!);
      else target.querySelector<HTMLAnchorElement>('.tool-card__identity a')?.focus({ preventScroll: true });
    }
  }
  mobile.addEventListener('change', () => {
    syncCardMode();
    updateBar();
    setExpanded(false);
    if (!printing) filter?.refresh();
  });

  // 打印完整匹配集并展开折叠区，同时恢复为完整信息卡片而非图标瓷贴。
  window.addEventListener('beforeprint', () => {
    printing = true;
    syncCardMode();
    filter?.refresh();
    root.querySelectorAll<HTMLDetailsElement>('[data-collapse]').forEach((details) => {
      details.open = true;
    });
  });
  window.addEventListener('afterprint', () => {
    printing = false;
    syncCardMode();
    filter?.refresh();
  });

  root.dataset.catalogReady = 'true';
}
