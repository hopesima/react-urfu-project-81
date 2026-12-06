import Tag from './Tag.js';

type FormOptions = { url?: string; method?: string };
type HtmlAttributes = Record<string, string | number>;
type InputOptions = {
  as?: string;
  label?: string;
  labelHtml?: HtmlAttributes;
  [key: string]: string | number | HtmlAttributes | undefined;
};

class FormBuilder {
  private readonly fields: Tag[] = [];

  constructor(private readonly template: Record<string, unknown>) {}

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const { as, label, labelHtml, ...attributes } = options;
    const fieldAttributes: HtmlAttributes = {};
    for (const [key, attributeValue] of Object.entries(attributes)) {
      if (typeof attributeValue === 'string' || typeof attributeValue === 'number') {
        fieldAttributes[key] = attributeValue;
      }
    }
    const value = String(this.template[name]);
    const labelText = label ?? name.charAt(0).toUpperCase() + name.slice(1);
    this.fields.push(new Tag('label', { for: name, ...labelHtml }, labelText));

    if (as === 'textarea') {
      const field = new Tag('textarea', { cols: 20, rows: 40, name, ...fieldAttributes }, value);
      this.fields.push(field);
      return;
    }

    const field = new Tag('input', { name, type: 'text', value, ...fieldAttributes });
    this.fields.push(field);
  }

  submit(text = 'Save'): void {
    this.fields.push(new Tag('input', { type: 'submit', value: text }));
  }

  toString(): string {
    return this.fields.map((field) => field.toString()).join('');
  }
}

class HexletCode {
  static formFor(
    template: Record<string, unknown>,
    options: FormOptions,
    callback: (form: FormBuilder) => void,
  ): string {
    const builder = new FormBuilder(template);
    callback(builder);

    const formTag = new Tag(
      'form',
      { method: options.method ?? 'post', action: options.url ?? '#' },
      builder.toString(),
    );
    return formTag.toString();
  }
}

export default HexletCode;
