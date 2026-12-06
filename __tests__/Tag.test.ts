import { describe, expect, it } from 'vitest';
import Tag from '../src/Tag.js';

describe('Tag', () => {
  it('generates a void tag', () => {
    expect(new Tag('br').toString()).toBe('<br>');
  });

  it('generates a void tag with attributes', () => {
    const tag = new Tag('img', { src: 'path/to/image' });

    expect(tag.toString()).toBe('<img src="path/to/image">');
  });

  it('generates a tag with multiple attributes', () => {
    const tag = new Tag('input', { type: 'submit', value: 'Save' });

    expect(tag.toString()).toBe('<input type="submit" value="Save">');
  });

  it('generates a paired tag with content', () => {
    expect(new Tag('label', {}, 'Email').toString()).toBe('<label>Email</label>');
  });

  it('generates a paired tag with attributes and content', () => {
    const tag = new Tag('label', { for: 'email' }, 'Email');

    expect(tag.toString()).toBe('<label for="email">Email</label>');
  });

  it('generates an empty paired tag', () => {
    expect(new Tag('div').toString()).toBe('<div></div>');
  });
});
