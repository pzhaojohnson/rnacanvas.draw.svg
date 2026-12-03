/**
 * @jest-environment jsdom
 */

import { Line } from './Line';

describe('`class Line`', () => {
  test('`domNode`', () => {
    var domNode = document.createElementNS('http://www.w3.org/2000/svg', 'line');

    var line = new Line(domNode);

    expect(line.domNode).toBe(domNode);

    expect(domNode).toBeTruthy();
  });

  test('`closestPoint()`', () => {
    var line = new Line(LineMock.create({ x1: 0, y1: 0, x2: 10, y2: 0 }));

    // projects onto the interior of the line
    expect(line.closestPoint({ x: 5, y: 5 })).toStrictEqual({ x: 5, y: 0, length: 5 });

    // clamps to the endpoints
    expect(line.closestPoint({ x: -3, y: 4 })).toStrictEqual({ x: 0, y: 0, length: 0 });
    expect(line.closestPoint({ x: 20, y: -4 })).toStrictEqual({ x: 10, y: 0, length: 10 });

    // diagonal line
    var line = new Line(LineMock.create({ x1: 0, y1: 0, x2: 3, y2: 4 }));

    var p = line.closestPoint({ x: 4, y: 3 });

    expect(p.x).toBeCloseTo(2.88, 10);
    expect(p.y).toBeCloseTo(3.84, 10);
    expect(p.length).toBeCloseTo(4.8, 10);

    // zero-length line
    var line = new Line(LineMock.create({ x1: 2, y1: 3, x2: 2, y2: 3 }));

    expect(line.closestPoint({ x: 10, y: 10 })).toStrictEqual({ x: 2, y: 3, length: 0 });
  });

  test('`shift()`', () => {
    var domNode = LineMock.create({ x1: 1, y1: 2, x2: 3.5, y2: -4 });

    new Line(domNode).shift(10, 20);

    expect(['x1', 'y1', 'x2', 'y2'].map(name => domNode[name].baseVal.value)).toStrictEqual([11, 22, 13.5, 16]);

    new Line(domNode).shift(-15, -0.5);

    expect(['x1', 'y1', 'x2', 'y2'].map(name => domNode[name].baseVal.value)).toStrictEqual([-4, 21.5, -1.5, 15.5]);

    // zero vector
    new Line(domNode).shift(0, 0);

    expect(['x1', 'y1', 'x2', 'y2'].map(name => domNode[name].baseVal.value)).toStrictEqual([-4, 21.5, -1.5, 15.5]);

    // defaults to zero
    var domNode = LineMock.create();

    new Line(domNode).shift(3, 4);

    expect(['x1', 'y1', 'x2', 'y2'].map(name => domNode[name].baseVal.value)).toStrictEqual([3, 4, 3, 4]);
  });
});

const LineMock = {
  create: ({ x1 = 0, y1 = 0, x2 = 0, y2 = 0 } = {}) => {
    var domNode = document.createElementNS('http://www.w3.org/2000/svg', 'line');

    domNode.setAttribute('x1', `${x1}`);

    // reflects the attribute (as is the case for real SVG elements)
    Object.defineProperty(domNode, 'x1', {
      get: () => ({ baseVal: { value: parseFloat(domNode.getAttribute('x1')) } }),
    });

    domNode.setAttribute('y1', `${y1}`);

    // reflects the attribute (as is the case for real SVG elements)
    Object.defineProperty(domNode, 'y1', {
      get: () => ({ baseVal: { value: parseFloat(domNode.getAttribute('y1')) } }),
    });

    domNode.setAttribute('x2', `${x2}`);

    // reflects the attribute (as is the case for real SVG elements)
    Object.defineProperty(domNode, 'x2', {
      get: () => ({ baseVal: { value: parseFloat(domNode.getAttribute('x2')) } }),
    });

    domNode.setAttribute('y2', `${y2}`);

    // reflects the attribute (as is the case for real SVG elements)
    Object.defineProperty(domNode, 'y2', {
      get: () => ({ baseVal: { value: parseFloat(domNode.getAttribute('y2')) } }),
    });

    return domNode;
  }
};
