const DEG = Math.PI / 180;

export function heightToAngle(height, { rodLength, stages }) {
  validateShape(rodLength, stages);
  if (!Number.isFinite(height) || height < 0 || height > rodLength * stages) {
    throw new RangeError(`Height must be between 0 and ${rodLength * stages}`);
  }
  return Math.asin(height / (rodLength * stages)) / DEG;
}

export function angleToHeight(angle, { rodLength, stages }) {
  validateShape(rodLength, stages);
  if (!Number.isFinite(angle) || angle < 0 || angle > 90) {
    throw new RangeError('Angle must be between 0 and 90 degrees');
  }
  return rodLength * stages * Math.sin(angle * DEG);
}

export function solveScissorGeometry(angle, { rodLength = 128, stages = 2 } = {}) {
  validateShape(rodLength, stages);
  if (!Number.isFinite(angle) || angle < 0 || angle > 90) {
    throw new RangeError('Angle must be between 0 and 90 degrees');
  }

  const radians = angle * DEG;
  const span = rodLength * Math.cos(radians);
  const rise = rodLength * Math.sin(radians);
  const levels = Array.from({ length: stages + 1 }, (_, index) => ({
    left: [0, index * rise],
    right: [span, index * rise],
  }));
  const links = [];
  const centers = [];

  for (let index = 0; index < stages; index += 1) {
    links.push(
      [levels[index].left, levels[index + 1].right],
      [levels[index].right, levels[index + 1].left],
    );
    centers.push([span / 2, (index + 0.5) * rise]);
  }

  return {
    angle,
    span,
    height: stages * rise,
    levels,
    links,
    centers,
    ground: levels[0].left,
    sliders: [levels[0].right, levels[stages].right],
  };
}

function validateShape(rodLength, stages) {
  if (!Number.isFinite(rodLength) || rodLength <= 0 ||
      !Number.isSafeInteger(stages) || stages < 1) {
    throw new RangeError('Rod length must be positive and stages a positive integer');
  }
}
