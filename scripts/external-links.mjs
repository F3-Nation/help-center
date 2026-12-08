// Apply the same link policy to standalone Markdown and embedded reader content.
export default function externalLinks() {
  return function transform(tree) {
    function visit(node) {
      if (node.type === 'element' && node.tagName === 'a') {
        const href = node.properties?.href;
        if (typeof href === 'string' && /^https?:\/\//i.test(href)) {
          const url = new URL(href);
          if (url.hostname !== 'f3-nation.github.io') {
            node.properties.target = '_blank';
            const rel = node.properties.rel || [];
            node.properties.rel = [...new Set([...(Array.isArray(rel) ? rel : rel.split(/\s+/)), 'noopener'])];
            node.children.push(
              { type: 'element', tagName: 'span', properties: { ariaHidden: 'true' }, children: [{ type: 'text', value: ' ↗' }] },
              { type: 'element', tagName: 'span', properties: { className: ['new-tab-notice'] }, children: [{ type: 'text', value: ' (opens in a new tab)' }] },
            );
          }
        }
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}
