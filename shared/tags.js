// Tag colours, shared by the server and the web UI so a new tag shows its colour
// immediately, before the server has answered.

export const TAG_COLORS = ['slate', 'blue', 'teal', 'green', 'amber', 'orange', 'rose', 'violet'];

/** A stable colour for a tag name (same name, same colour). */
export function tagColor(name) {
  let h = 0;
  for (const ch of String(name).toLowerCase()) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return TAG_COLORS[h % TAG_COLORS.length];
}
