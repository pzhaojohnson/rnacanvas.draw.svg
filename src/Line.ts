export class Line {
  constructor(readonly domNode: SVGLineElement) {}

  /**
   * Calculates and returns the closest point along the line to the given point
   * (as well as the length along the line that the closest point is at).
   */
  closestPoint(p: Point): Point & { length: number } {
    let x1 = this.domNode.x1.baseVal.value;
    let y1 = this.domNode.y1.baseVal.value;
    let x2 = this.domNode.x2.baseVal.value;
    let y2 = this.domNode.y2.baseVal.value;

    let dx = x2 - x1;
    let dy = y2 - y1;

    let lengthSquared = dx**2 + dy**2;

    // zero-length line
    if (lengthSquared === 0) {
      return { x: x1, y: y1, length: 0 };
    }

    // fraction along the line (clamped to the line segment)
    let t = ((p.x - x1) * dx + (p.y - y1) * dy) / lengthSquared;
    t = Math.min(1, Math.max(0, t));

    return {
      x: x1 + t * dx,
      y: y1 + t * dy,

      length: t * Math.sqrt(lengthSquared),
    };
  }

  /**
   * Shifts the line element by the specified vector.
   *
   * Modifies the `x1`, `y1`, `x2` and `y2` attributes (rather than the `transform` attribute, for instance).
   */
  shift(dx: number, dy: number): void {
    this.domNode.setAttribute('x1', `${this.domNode.x1.baseVal.value + dx}`);
    this.domNode.setAttribute('y1', `${this.domNode.y1.baseVal.value + dy}`);

    this.domNode.setAttribute('x2', `${this.domNode.x2.baseVal.value + dx}`);
    this.domNode.setAttribute('y2', `${this.domNode.y2.baseVal.value + dy}`);
  }
}

type Point = {
  x: number;
  y: number;
};
