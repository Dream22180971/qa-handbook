export function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(
      () => true,
      () => fallbackCopy(text),
    );
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text: string): boolean {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

export function flashButton(btn: HTMLButtonElement, label = '已复制', ms = 1500): void {
  if (!btn.dataset.original) btn.dataset.original = btn.textContent || '';
  btn.textContent = label;
  window.setTimeout(() => {
    btn.textContent = btn.dataset.original || '';
  }, ms);
}

export function escapeHtml(str: string): string {
  return str.replace(/[&<>"']/g, (ch) => {
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return map[ch] || ch;
  });
}

export function randomInt(maxExclusive: number): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return Math.floor((buf[0]! / 4294967296) * maxExclusive);
}

export function pick<T>(list: readonly T[]): T {
  return list[randomInt(list.length)]!;
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}
