// World axes: x along the rails, y across the plate, z upward.
export function createProjector({view = 'isometric', origin = [0, 0], scale = 1,
  projectionAngle = 30, yaw, position = {}} = {}) {
  const {x = 0, y = 0, z = 0} = position;
  const a = projectionAngle * Math.PI / 180;
  const b = (yaw ?? 45) * Math.PI / 180;
  return (u, v, h) => {
    const X = x + u, Y = y + v, Z = z + h;
    if (view === 'side') return [origin[0] + X*scale, origin[1] - Z*scale];
    if (yaw !== undefined) return [
      origin[0]+(X*Math.cos(b)-Y*Math.sin(b))*scale,
      origin[1]+((X*Math.sin(b)+Y*Math.cos(b))*Math.sin(a)-Z*Math.cos(a))*scale
    ];
    return [origin[0] + (X-Y)*Math.cos(a)*scale,
      origin[1] + ((X+Y)*Math.sin(a)-Z)*scale];
  };
}
