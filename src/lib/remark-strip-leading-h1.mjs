/**
 * Remove a leading level-1 Markdown heading (Sätteri mdast plugin).
 *
 * Resource reader pages render the document title in the page header as the
 * only <h1>, while the source Markdown files keep their own `# 标题` line so
 * they still work as standalone downloads. Dropping that leading heading at
 * render time avoids duplicate <h1> elements without touching the files.
 */
export default function stripLeadingH1() {
  return {
    name: 'strip-leading-h1',
    before(root, ctx) {
      const first = root.children?.[0];
      if (first && first.type === 'heading' && first.depth === 1) {
        ctx.removeChildAt(root, 0);
      }
    },
  };
}
