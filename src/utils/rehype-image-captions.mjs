// Turn an image's optional Markdown title into a visible figure caption.
export default function imageCaptions() {
  return (tree) => {
    function visit(node) {
      if (!Array.isArray(node.children)) return;
      for (let index = 0; index < node.children.length; index++) {
        const child = node.children[index];
        if (child.type === 'element' && child.tagName === 'p') {
          const meaningful = child.children.filter((item) => item.type !== 'text' || item.value.trim());
          const image = meaningful.length === 1 ? meaningful[0] : null;
          if (image?.type === 'element' && image.tagName === 'img' && typeof image.properties?.title === 'string' && image.properties.title.trim()) {
            const caption = image.properties.title;
            delete image.properties.title;
            node.children[index] = { type: 'element', tagName: 'figure', properties: {}, children: [image, { type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: caption }] }] };
            continue;
          }
        }
        visit(child);
      }
    }
    visit(tree);
  };
}
