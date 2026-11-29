interface SearchItem {
  title: string;
  href: string;
  meta: string;
}

function isTyping(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

function feedEntries(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>('[data-feed] .entry')];
}

export function boot(items: SearchItem[]): void {
  const dialogEl = document.querySelector<HTMLElement>('#search');
  const inputEl = document.querySelector<HTMLInputElement>('#search-input');
  const listEl = document.querySelector<HTMLUListElement>('#search-results');
  const openButton = document.querySelector<HTMLButtonElement>('.search-open');
  if (!dialogEl || !inputEl || !listEl || !openButton) {
    return;
  }

  const dialog: HTMLElement = dialogEl;
  const input: HTMLInputElement = inputEl;
  const list: HTMLUListElement = listEl;

  let active = -1;
  let hot = -1;
  let restore: HTMLElement | null = null;

  function matches(query: string): SearchItem[] {
    const q = query.trim().toLowerCase();
    const found = items.filter((item) => {
      if (!q) {
        return true;
      }
      return `${item.title} ${item.meta}`.toLowerCase().includes(q);
    });
    return found.slice(0, 12);
  }

  function paint(query: string): void {
    const found = matches(query);
    if (active >= found.length) {
      active = found.length - 1;
    }
    list.replaceChildren();
    if (found.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'search-empty';
      empty.textContent = 'No entry';
      list.append(empty);
      return;
    }
    found.forEach((item, index) => {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = item.href;
      link.className = index === active ? 'is-hot' : '';
      const title = document.createElement('span');
      title.textContent = item.title;
      const meta = document.createElement('span');
      meta.className = 'search-meta';
      meta.textContent = item.meta;
      link.append(title, meta);
      li.append(link);
      list.append(li);
    });
  }

  function open(): void {
    restore = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.hidden = false;
    input.value = '';
    active = 0;
    paint('');
    input.focus();
  }

  function close(): void {
    dialog.hidden = true;
    active = -1;
    restore?.focus();
  }

  function move(delta: number): void {
    const count = matches(input.value).length;
    if (count === 0) {
      return;
    }
    active = active < 0 ? 0 : (active + delta + count) % count;
    paint(input.value);
    list.querySelectorAll('a')[active]?.scrollIntoView({ block: 'nearest' });
  }

  openButton.addEventListener('click', () => {
    open();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      close();
    }
  });

  input.addEventListener('input', () => {
    active = 0;
    paint(input.value);
  });

  function mark(next: number): void {
    const entries = feedEntries();
    if (entries.length === 0) {
      return;
    }
    hot = next;
    entries.forEach((entry, index) => {
      entry.classList.toggle('is-hot', index === hot);
    });
    entries[hot]?.scrollIntoView({ block: 'nearest' });
  }

  document.addEventListener('keydown', (event) => {
    const command = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
    if (command) {
      event.preventDefault();
      if (dialog.hidden) {
        open();
      } else {
        close();
      }
      return;
    }

    if (!dialog.hidden) {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        move(1);
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        move(-1);
        return;
      }
      if (event.key === 'Enter' && active >= 0) {
        const link = list.querySelectorAll('a')[active];
        if (link instanceof HTMLAnchorElement) {
          event.preventDefault();
          window.location.assign(link.href);
        }
      }
      return;
    }

    if (isTyping(event.target) || event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }

    const entries = feedEntries();
    if (entries.length === 0) {
      return;
    }

    if (event.key === 'j') {
      event.preventDefault();
      mark(Math.min(hot + 1, entries.length - 1));
      return;
    }
    if (event.key === 'k') {
      event.preventDefault();
      mark(Math.max(hot - 1, 0));
      return;
    }
    if (event.key === 'Enter' && hot >= 0 && !(event.target instanceof HTMLAnchorElement)) {
      const href = entries[hot]?.dataset.href;
      if (href) {
        event.preventDefault();
        window.location.assign(href);
      }
    }
  });
}
