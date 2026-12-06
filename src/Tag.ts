type Attributes = Record<string, string | number>;

const VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

class Tag {
  constructor(
    private readonly name: string,
    private readonly attributes: Attributes = {},
    private readonly content: string = '',
  ) {}

  toString(): string {
    const attributes = Object.entries(this.attributes).map(([key, value]) => `${key}="${value}"`);

    const openingTag = [this.name, ...attributes].join(' ');

    if (VOID_TAGS.has(this.name)) {
      return `<${openingTag}>`;
    }

    return `<${openingTag}>${this.content}</${this.name}>`;
  }
}

export default Tag;
