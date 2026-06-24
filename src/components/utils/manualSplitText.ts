type SplitTarget = string | Element | Element[];

type SplitTextOptions = {
  type?: string;
  linesClass?: string;
};

const toElements = (target: SplitTarget): HTMLElement[] => {
  if (typeof target === "string") {
    return Array.from(document.querySelectorAll<HTMLElement>(target));
  }

  if (Array.isArray(target)) {
    return target.filter((item): item is HTMLElement => item instanceof HTMLElement);
  }

  return target instanceof HTMLElement ? [target] : [];
};

export default class ManualSplitText {
  chars: HTMLElement[] = [];
  words: HTMLElement[] = [];
  lines: HTMLElement[] = [];

  private originals = new Map<HTMLElement, string>();

  constructor(target: SplitTarget | string[], options: SplitTextOptions = {}) {
    const targets = Array.isArray(target)
      ? target.flatMap((item) => toElements(item))
      : toElements(target);
    const type = options.type ?? "chars";

    targets.forEach((element) => {
      this.originals.set(element, element.innerHTML);
      this.splitElement(element, type, options.linesClass);
    });
  }

  revert() {
    this.originals.forEach((html, element) => {
      element.innerHTML = html;
    });
    this.chars = [];
    this.words = [];
    this.lines = [];
  }

  private splitElement(element: HTMLElement, type: string, linesClass?: string) {
    const splitChars = type.includes("chars");
    const splitWords = type.includes("words");
    const splitLines = type.includes("lines");
    const text = element.textContent ?? "";
    const line = document.createElement("span");

    if (splitLines) {
      line.className = linesClass ?? "";
      line.style.display = "inline-block";
      this.lines.push(line);
    }

    const container = splitLines ? line : document.createDocumentFragment();
    const parts = text.match(/\S+|\s+/g) ?? [];

    parts.forEach((part) => {
      if (/^\s+$/.test(part)) {
        container.appendChild(document.createTextNode(part));
        return;
      }

      const word = document.createElement("span");
      word.style.display = "inline-block";

      if (splitWords) {
        this.words.push(word);
      }

      if (splitChars) {
        Array.from(part).forEach((character) => {
          const char = document.createElement("span");
          char.textContent = character;
          char.style.display = "inline-block";
          word.appendChild(char);
          this.chars.push(char);
        });
      } else {
        word.textContent = part;
      }

      container.appendChild(word);
    });

    element.replaceChildren(container);
  }
}
