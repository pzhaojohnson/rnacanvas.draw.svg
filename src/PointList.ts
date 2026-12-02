export class PointList {
  /**
   * Returns a point list matching the specified `SVGPointList` instance.
   */
  static matching(target: SVGPointList): PointList {
    let points: { x: number, y: number }[] = [];

    for (let i = 0; i < target.numberOfItems; i++) {
      let point = target.getItem(i);

      points.push({ x: point.x, y: point.y });
    }

    return new PointList(points);
  }

  readonly #points: { x: number, y: number }[];

  constructor(points: { x: number, y: number }[]) {
    this.#points = points.map(({ x, y }) => ({ x, y }));
  }

  /**
   * Returns a new point list shifted by the specified vector.
   *
   * Does not modify this point list.
   */
  shifted(dx: number, dy: number): PointList {
    return new PointList(this.#points.map(({ x, y }) => ({ x: x + dx, y: y + dy })));
  }

  /**
   * Returns the string that would be the value of an SVG `points` attribute representing this point list.
   */
  toString(): string {
    return this.#points.map(({ x, y }) => `${x},${y}`).join(' ');
  }
}
