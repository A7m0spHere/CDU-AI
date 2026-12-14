// 只记录有正文的章节路径，首页从本次构建的已发布章节中查找标题与链接。
const key = 'cdu-ai:last-guide';
const current = document.querySelector<HTMLElement>('[data-published-guide]')?.dataset.publishedGuide;
const link = document.querySelector<HTMLAnchorElement>('[data-resume-guide]');
const caption = document.querySelector<HTMLElement>('[data-last-chapter]');

function syncChapter() {
  try {
    if (current) localStorage.setItem(key, current);
    if (!link || !caption) return;
    const last = localStorage.getItem(key);
    const chapters: { href: string; title: string }[] = JSON.parse(link.dataset.resumeGuide!);
    const chapter = chapters.find(item => item.href === last);
    link.href = chapter?.href ?? '/guide/';
    link.querySelector('[data-guide-action]')!.textContent = chapter ? '继续学习' : '开始学习';
    caption.hidden = !chapter;
    caption.textContent = chapter ? '上次阅读 · ' + chapter.title : '';
  } catch {
    // 存储不可用时保留原生指南入口。
  }
}

syncChapter();
window.addEventListener('pageshow', event => {
  if (event.persisted) syncChapter();
});
export {};
