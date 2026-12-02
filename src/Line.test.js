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
