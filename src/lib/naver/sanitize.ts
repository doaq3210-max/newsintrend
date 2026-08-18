const ENTITY_MAP: Record<string, string> = {
  "&quot;": '"',
  "&apos;": "'",
  "&#39;": "'",
  "&lt;": "<",
  "&gt;": ">",
  "&nbsp;": " ",
  "&amp;": "&",
};

export function stripAndDecode(html: string): string {
  const withoutTags = html.replace(/<[^>]+>/g, "");
  return withoutTags.replace(
    /&quot;|&apos;|&#39;|&lt;|&gt;|&nbsp;|&amp;/g,
    (match) => ENTITY_MAP[match] ?? match
  );
}
