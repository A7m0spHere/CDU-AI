const storageKey = 'cdu-ai:tool-library:v1';
type Library = { favorites: string[]; recent: string[] };

export function initToolLibrary(root: HTMLElement, cards: Map<string, HTMLElement>, labels: Record<string, string>) {
  const recentLimit = 20;
  const load = (): Library => {
    const valid = (ids: unknown): string[] =>
      Array.isArray(ids) ? [...new Set(ids.filter(id => cards.has(id)))] : [];
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || '{}');
      return { favorites: valid(stored.favorites), recent: valid(stored.recent).slice(0, recentLimit) };
    } catch {
      return { favorites: [], recent: [] };
    }
  };
  let library = load();
  const panel = root.querySelector<HTMLElement>('[data-personal]')!;
  const grid = root.querySelector<HTMLElement>('[data-personal-grid]')!;
  const message = root.querySelector<HTMLElement>('[data-library-message]')!;
  const sheetSave = root.querySelector<HTMLButtonElement>('[data-sheet-save]')!;
  const empty = root.querySelector<HTMLElement>('[data-empty-state]')!;
  const heading = empty.querySelector('h2')!;
  const hint = empty.querySelector('p')!;
  const defaultTitle = heading.textContent;
  const defaultHint = hint.textContent;

  const sync = () => {
    root.querySelector('[data-favorites-count]')!.textContent = String(library.favorites.length);
    root.querySelector('[data-recent-count]')!.textContent = String(library.recent.length);
    cards.forEach((card, id) => {
      const button = card.querySelector<HTMLButtonElement>('[data-save]')!;
      if (button.hidden) button.hidden = false;
      const saved = String(library.favorites.includes(id));
      if (button.getAttribute('aria-pressed') !== saved) button.setAttribute('aria-pressed', saved);
    });
  };

  const persist = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(library));
      if (!message.classList.contains('sr-only') || message.textContent) {
        message.classList.add('sr-only');
        message.textContent = '';
      }
    } catch {
      message.classList.remove('sr-only');
      message.textContent = '浏览器未能保存记录，本次操作仅在当前页面有效。';
    }
    sync();
  };

  const idsFor = (category: string) =>
    category === 'favorites' || category === 'recent' ? library[category] : undefined;

  const show = (category: string) => {
    const ids = idsFor(category);
    panel.hidden = !ids;
    grid.classList.toggle('tool-grid', !!ids);
    heading.textContent = defaultTitle;
    hint.textContent = defaultHint;
    if (!ids) return false;
    const saved = category === 'favorites';
    panel.querySelector('h2')!.textContent = saved ? '我的收藏' : '最近使用';
    if (!ids.length) {
      heading.textContent = saved ? '还没有收藏工具' : '还没有使用记录';
      hint.textContent = saved ? '点击工具卡片或详情里的爱心，就可以在这里找到它。' : '打开工具官网或代码仓库后，最近使用的工具会出现在这里。';
    }
    // 复用原卡片，离开个人视图时由目录重新归组。
    for (const id of ids) {
      const card = cards.get(id)!;
      delete card.dataset.collapsed;
      card.querySelector('[data-tool-category-label]')!.textContent = labels[card.dataset.primaryCategory!];
      grid.append(card);
    }
    return true;
  };

  const toolId = (element: Element) => element.closest<HTMLElement>('[data-tool-id]')?.dataset.toolId ??
    element.closest<HTMLElement>('[data-tool-sheet]')?.dataset.currentTool;

  const bind = (refresh: () => void) => {
    const record = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a[target="_blank"]');
      if (!link || (event.type === 'auxclick' && event.button !== 1)) return;
      const id = toolId(link);
      if (!id || !cards.has(id)) return;
      library.recent = [id, ...library.recent.filter(other => other !== id)].slice(0, recentLimit);
      persist();
      if (root.dataset.library === 'recent') refresh();
    };
    root.addEventListener('click', record);
    root.addEventListener('auxclick', record);
    root.addEventListener('click', event => {
      const button = (event.target as Element).closest<HTMLButtonElement>('[data-save], [data-sheet-save]');
      if (!button) return;
      const id = toolId(button);
      if (!id || !cards.has(id)) return;
      const remove = library.favorites.includes(id);
      library.favorites = remove ? library.favorites.filter(other => other !== id) : [id, ...library.favorites];
      persist();
      if (button === sheetSave) button.setAttribute('aria-pressed', String(!remove));
      if (root.dataset.library === 'favorites') {
        refresh();
        if (button !== sheetSave) root.querySelector<HTMLButtonElement>('[data-filter-value="favorites"]')?.focus();
      }
    });
    window.addEventListener('storage', event => {
      if (event.key !== storageKey && event.key !== null) return;
      library = load();
      sync();
      const id = sheetSave.closest<HTMLElement>('dialog')?.dataset.currentTool;
      if (id) sheetSave.setAttribute('aria-pressed', String(library.favorites.includes(id)));
      if (root.dataset.library) refresh();
    });
  };
  root.querySelector<HTMLElement>('[data-library]')!.hidden = false;
  sync();
  return { bind, show, idsFor };
}
