export type DesignPart = {
  number: number;
  shape: "box" | "circle";
  x: number;
  y: number;
  width: number;
  height: number;
  connectsTo: number[];
};

export type DesignSpec = {
  id: "settling" | "screen" | "diverter";
  version: number;
  parts: DesignPart[];
  evidence: string[];
};

export function validDesign(spec: DesignSpec, evidence: ReadonlySet<string>): boolean {
  const numbers = new Set(spec.parts.map((part) => part.number));
  return ["settling", "screen", "diverter"].includes(spec.id)
    && Number.isSafeInteger(spec.version) && spec.version > 0
    && numbers.size === spec.parts.length && numbers.size > 0
    && spec.parts.every((part) =>
      Number.isSafeInteger(part.number) && part.number > 0
      && ["box", "circle"].includes(part.shape)
      && [part.x, part.y, part.width, part.height].every(Number.isFinite)
      && part.x >= 0 && part.y >= 0 && part.width > 0 && part.height > 0
      && part.x + part.width <= 200 && part.y + part.height <= 120
      && part.connectsTo.every((target) => target !== part.number && numbers.has(target)))
    && new Set(spec.evidence).size === spec.evidence.length
    && spec.evidence.every((id) => evidence.has(id));
}

export function rainwaterDesigns(evidence: string[]): DesignSpec[] {
  return [
    { id: "settling", version: 1, evidence, parts: [
      { number: 1, shape: "box", x: 25, y: 41, width: 150, height: 65, connectsTo: [2] },
      { number: 2, shape: "box", x: 100, y: 28, width: 32, height: 13, connectsTo: [1] },
    ] },
    { id: "screen", version: 1, evidence, parts: [
      { number: 1, shape: "box", x: 42, y: 55, width: 116, height: 40, connectsTo: [2] },
      { number: 2, shape: "box", x: 65, y: 35, width: 70, height: 20, connectsTo: [1] },
    ] },
    { id: "diverter", version: 1, evidence, parts: [
      { number: 1, shape: "box", x: 87, y: 18, width: 26, height: 80, connectsTo: [2] },
      { number: 2, shape: "circle", x: 86, y: 88, width: 28, height: 24, connectsTo: [1] },
    ] },
  ];
}
