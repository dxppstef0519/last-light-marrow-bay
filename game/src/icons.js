// The Last Light of Marrow Bay — the pocket icons.
// One clear job: the small SVG picture of each item in the inventory strip.

export const ICONS = {
  matches:
    '<svg viewBox="0 0 32 32" fill="none"><rect x="6" y="10" width="20" height="14" rx="2" fill="#b8452f"/><rect x="6" y="10" width="20" height="5" rx="2" fill="#8a3323"/><line x1="12" y1="17" x2="20" y2="17" stroke="#f2e7d0" stroke-width="2"/><circle cx="20" cy="17" r="2.4" fill="#ffc857"/></svg>',
  flask:
    '<svg viewBox="0 0 32 32" fill="none"><path d="M13 4h6v6l4 7v9a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-9l4-7V4z" fill="#7fae9e" opacity="0.45" stroke="#cfe8dd" stroke-width="1.6"/><path d="M12 5h8" stroke="#cfe8dd" stroke-width="1.6"/></svg>',
  flaskFull:
    '<svg viewBox="0 0 32 32" fill="none"><path d="M13 4h6v6l4 7v9a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-9l4-7V4z" fill="#e8a83d" stroke="#ffd97a" stroke-width="1.6"/><path d="M12 5h8" stroke="#ffd97a" stroke-width="1.6"/></svg>',
  key:
    '<svg viewBox="0 0 32 32" fill="none"><circle cx="11" cy="16" r="6" stroke="#ffc857" stroke-width="2.6"/><line x1="17" y1="16" x2="28" y2="16" stroke="#ffc857" stroke-width="2.6"/><line x1="24" y1="16" x2="24" y2="21" stroke="#ffc857" stroke-width="2.6"/><line x1="28" y1="16" x2="28" y2="20" stroke="#ffc857" stroke-width="2.6"/></svg>',
};

export function iconFor(itemId) {
  return ICONS[itemId] || "";
}
