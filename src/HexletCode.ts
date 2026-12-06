import Tag from './Tag.js';

type FormOptions = { url?: string; method?: string };
type InputOptions = Record<string, string | number>;

class FormBuilder {
  private readonly fields: Tag[] = [];

  constructor(private readonly template: Record<string, unknown>) {}

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const { as, ...attributes } = options;
    const value = String(this.template[name]);
    const labelText = name.charAt(0).toUpperCase() + name.slice(1);
    this.fields.push(new Tag('label', { for: name }, labelText));

    if (as === 'textarea') {
      const field = new Tag('textarea', { cols: 20, rows: 40, name, ...attributes }, value);
      this.fields.push(field);
      return;
    }

    const field = new Tag('input', { name, type: 'text', value, ...attributes });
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
      { action: options.url ?? '#', method: options.method ?? 'post' },
      builder.toString(),
    );
    return formTag.toString();
  }
}

export default HexletCode;
