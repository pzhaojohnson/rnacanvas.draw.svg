import { PointList } from './PointList';

describe('`class PointList`', () => {
  test('`static matching()`', () => {
    var list = PointList.matching(SVGPointListMock.create([[1, 2], [2.5, -3]]));

    expect(list.toString()).toBe('1,2 2.5,-3');

    expect(PointList.matching(SVGPointListMock.create([])).toString()).toBe('');
  });

  test('`shifted()`', () => {
    var list = new PointList([{ x: 1, y: 2 }, { x: 2.5, y: -3 }, { x: 0, y: 0 }]);

    expect(list.shifted(10, 20).toString()).toBe('11,22 12.5,17 10,20');

    // does not modify the original list
    expect(list.toString()).toBe('1,2 2.5,-3 0,0');

    // zero vector
    expect(list.shifted(0, 0).toString()).toBe('1,2 2.5,-3 0,0');

    // empty list
    expect(new PointList([]).shifted(5, 5).toString()).toBe('');
  });

  test('`toString()`', () => {
    expect(new PointList([]).toString()).toBe('');
    expect(new PointList([{ x: 1, y: -2 }]).toString()).toBe('1,-2');
    expect(new PointList([{ x: 0, y: 0.5 }, { x: 3, y: 4 }]).toString()).toBe('0,0.5 3,4');
  });
});

const SVGPointListMock = {
  create: (points) => {
    var items = points.map(([x, y]) => ({ x, y }));

    return {
      items,

      get numberOfItems() { return items.length; },

      getItem: (i) => items[i],
    };
  },
};
