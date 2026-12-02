import { LengthList } from './LengthList';

describe('`class LengthList`', () => {
  test('`static matching()`', () => {
    var list = LengthList.matching(SVGLengthListMock.create([1, 2.5, -3]));

    expect(list.toString()).toBe('1 2.5 -3');

    expect(LengthList.matching(SVGLengthListMock.create([])).isEmpty()).toBe(true);
  });

  test('`isEmpty()`', () => {
    expect(new LengthList([]).isEmpty()).toBe(true);

    expect(new LengthList([0]).isEmpty()).toBe(false);
    expect(new LengthList([1, 2, 3]).isEmpty()).toBe(false);
  });

  test('`shifted()`', () => {
    var list = new LengthList([1, 2.5, -3]);

    expect(list.shifted(10).toString()).toBe('11 12.5 7');

    // does not modify the original list
    expect(list.toString()).toBe('1 2.5 -3');

    expect(list.shifted(-20).toString()).toBe('-19 -17.5 -23');

    // zero offset
    expect(list.shifted(0).toString()).toBe('1 2.5 -3');

    // empty list
    expect(new LengthList([]).shifted(5).toString()).toBe('');
  });

  test('`toString()`', () => {
    expect(new LengthList([]).toString()).toBe('');
    expect(new LengthList([5]).toString()).toBe('5');
    expect(new LengthList([1, -2.5, 0]).toString()).toBe('1 -2.5 0');
  });
});

const SVGLengthListMock = {
  create: values => {
    var items = values.map(value => ({ value }));

    return {
      numberOfItems: items.length,
      getItem: i => items[i],
      items,
    };
  },
};
