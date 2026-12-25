/**
 * Búsquedas para los tests. No dependen de la etiqueta HTML ni de las clases,
 * para que sigan valiendo al cambiar la estructura de una plantilla.
 */
/** Texto con los nodos separados: dos elementos contiguos no se unen. */
export function visibleText(element: Element): string {
  const walker = element.ownerDocument.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT,
  );
  const parts: string[] = [];
  while (walker.nextNode()) {
    parts.push(walker.currentNode.textContent ?? '');
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

/** Elementos más internos que contienen el texto. */
export function allByText(root: Element, text: string): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>('*')).filter(
    (element) =>
      visibleText(element).includes(text) &&
      !Array.from(element.children).some((child) =>
        visibleText(child).includes(text),
      ),
  );
}

export function byText(root: Element, text: string): HTMLElement {
  const matches = allByText(root, text);
  if (matches.length !== 1) {
    throw new Error(
      `Se esperaba un elemento con el texto "${text}" y hay ${matches.length}`,
    );
  }
  return matches[0];
}

export function byField(
  root: Element,
  name: string,
): HTMLInputElement | HTMLTextAreaElement {
  const field = root.querySelector<HTMLInputElement | HTMLTextAreaElement>(
    `[formcontrolname="${name}"]`,
  );
  if (!field) {
    throw new Error(`No existe el campo "${name}"`);
  }
  return field;
}
