/**
 * Shared geometric paths for the Pylarix monogram (200x220 coordinate space).
 * Used identically by both the 2D SVG <PylarixMark /> and the 3D extruded Three.js sculpture.
 */

export const PYLARIX_VIEWBOX = "0 0 200 220";

export const PYLARIX_SVG_PATHS = {
  crown: "M 77 25 Q 100 18 123 25 L 100 52 Z",
  leftWing:
    "M 67 29 L 94 61 L 95 205 L 77 69 L 62 52 L 38 66 L 64 140 L 18 59 Z",
  rightWing:
    "M 133 29 L 106 61 L 105 205 L 123 69 L 138 52 L 162 66 L 136 140 L 182 59 Z",
};

/**
 * Normalized 2D polygon vertices centered around (0, 0) for Three.js ExtrudeGeometry.
 * Y is inverted (upward positive) and scaled to ~[-1.8, 1.8] world units.
 */
function toWorld(x: number, y: number): [number, number] {
  const scale = 0.0195;
  return [(x - 100) * scale, (105 - y) * scale];
}

export const PYLARIX_3D_POLYGONS: [number, number][][] = [
  // Top crown (arched with intermediate curve points)
  [
    toWorld(77, 25),
    toWorld(88.5, 21.8),
    toWorld(100, 20.8),
    toWorld(111.5, 21.8),
    toWorld(123, 25),
    toWorld(100, 52),
  ],
  // Left wing blade
  [
    toWorld(67, 29),
    toWorld(94, 61),
    toWorld(95, 205),
    toWorld(77, 69),
    toWorld(62, 52),
    toWorld(38, 66),
    toWorld(64, 140),
    toWorld(18, 59),
  ],
  // Right wing blade
  [
    toWorld(133, 29),
    toWorld(182, 59),
    toWorld(136, 140),
    toWorld(162, 66),
    toWorld(138, 52),
    toWorld(123, 69),
    toWorld(105, 205),
    toWorld(106, 61),
  ],
];

