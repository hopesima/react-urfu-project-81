import Tag from './Tag.js';

type FormOptions = { url?: string };

class HexletCode {
  static formFor(
    _template: Record<string, unknown>,
    options: FormOptions,
    _callback: (form: unknown) => void,
  ): string {
    const formTag = new Tag('form', { action: options.url ?? '#', method: 'post' });
    return formTag.toString();
  }
}

export default HexletCode;
