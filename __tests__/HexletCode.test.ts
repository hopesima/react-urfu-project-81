import { describe, expect, it } from 'vitest';
import HexletCode from '../src/index.js';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

describe('HexletCode.formFor', () => {
  it('creates an empty form with the default action', () => {
    const form = HexletCode.formFor(template, {}, () => {});

    expect(form).toBe('<form method="post" action="#"></form>');
  });

  it('uses the given URL as the form action', () => {
    const form = HexletCode.formFor(template, { url: '/users' }, () => {});

    expect(form).toBe('<form method="post" action="/users"></form>');
  });

  it('creates text inputs and textareas from template fields', () => {
    const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
      f.input('name');
      f.input('job', { as: 'textarea' });
    });

    expect(form).toBe(
      '<form method="post" action="#"><label for="name">Name</label><input name="name" type="text" value="rob"><label for="job">Job</label><textarea cols="20" rows="40" name="job">hexlet</textarea></form>',
    );
  });

  it('adds custom attributes to a text input', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name', { class: 'user-input' });
      f.input('job');
    });

    expect(form).toBe(
      '<form method="post" action="#"><label for="name">Name</label><input name="name" type="text" value="rob" class="user-input"><label for="job">Job</label><input name="job" type="text" value="hexlet"></form>',
    );
  });

  it('overrides default textarea dimensions', () => {
    const form = HexletCode.formFor(template, { url: '#' }, (f) => {
      f.input('job', { as: 'textarea', rows: 50, cols: 50 });
    });

    expect(form).toBe(
      '<form method="post" action="#"><label for="job">Job</label><textarea cols="50" rows="50" name="job">hexlet</textarea></form>',
    );
  });

  it('adds a submit button with the default text', () => {
    const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
      f.input('name');
      f.input('job');
      f.submit();
    });

    expect(form).toBe(
      '<form method="post" action="#"><label for="name">Name</label><input name="name" type="text" value="rob"><label for="job">Job</label><input name="job" type="text" value="hexlet"><input type="submit" value="Save"></form>',
    );
  });

  it('uses the given submit button text', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name');
      f.submit('Wow');
    });

    expect(form).toBe(
      '<form method="post" action="#"><label for="name">Name</label><input name="name" type="text" value="rob"><input type="submit" value="Wow"></form>',
    );
  });

  it('uses custom label text and HTML attributes only on the label', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name', {
        label: 'User',
        labelHtml: { class: 'form-label', id: 'name-label' },
      });
      f.submit('Ok');
    });

    expect(form).toBe(
      '<form method="post" action="#"><label for="name" class="form-label" id="name-label">User</label><input name="name" type="text" value="rob"><input type="submit" value="Ok"></form>',
    );
  });

  it('rejects a field missing from the template', () => {
    expect(() =>
      HexletCode.formFor(template, { url: '/users' }, (f) => {
        f.input('age');
      }),
    ).toThrow("Field 'age' does not exist in the template.");
  });
});
