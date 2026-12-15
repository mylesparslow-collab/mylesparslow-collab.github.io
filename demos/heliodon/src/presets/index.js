// Three complete example plans. Coordinates are metres in plan space (x right, y up).
// Windows replace wall spans and share exact end points with the walls beside them.

const underlay = () => ({ dataUrl: null, metersPerPixel: 0.01, offset: [0, 0] });
const walls = (rows) => rows.map(([ax, ay, bx, by], i) => ({ id: `w${i + 1}`, a: [ax, ay], b: [bx, by] }));
const windows = (rows) => rows.map(([ax, ay, bx, by, sill, head], i) => ({ id: `g${i + 1}`, a: [ax, ay], b: [bx, by], sill, head }));
const rooms = (rows) => rows.map(([name, polygon], i) => ({ id: `r${i + 1}`, name, polygon }));
const obstructions = (rows) => rows.map(([ax, ay, bx, by, height], i) => ({ id: `o${i + 1}`, a: [ax, ay], b: [bx, by], height }));

// About 9 x 7 m open plan. South (y = 0) and west (x = 0) facades are mostly glass.
// Bedroom partition in the north-east corner with a doorway. A lower building stands 20 m south.
const cornerLoft = {
  version: 1,
  name: 'Corner loft',
  site: { lat: 40.7128, lon: -74.006, timeZone: 'America/New_York' },
  northDeg: 0,
  ceilingHeight: 3.2,
  displayUnits: 'imperial',
  walls: walls([
    // south facade
    [0, 0, 1.2, 0], [4.2, 0, 4.8, 0], [7.8, 0, 9, 0],
    // east facade
    [9, 0, 9, 3.5], [9, 3.5, 9, 4.5], [9, 6, 9, 7],
    // north facade
    [9, 7, 5.5, 7], [5.5, 7, 0, 7],
    // west facade
    [0, 7, 0, 6.2], [0, 4, 0, 3.6], [0, 1, 0, 0],
    // bedroom partition, doorway between x = 6.8 and 7.7
    [9, 3.5, 7.7, 3.5], [6.8, 3.5, 5.5, 3.5], [5.5, 3.5, 5.5, 7],
  ]),
  windows: windows([
    [1.2, 0, 4.2, 0, 0.45, 2.9], [4.8, 0, 7.8, 0, 0.45, 2.9],
    [9, 4.5, 9, 6, 0.9, 2.2],
    [0, 6.2, 0, 4, 0.45, 2.9], [0, 3.6, 0, 1, 0.45, 2.9],
  ]),
  rooms: rooms([
    ['Living and kitchen', [[0, 0], [9, 0], [9, 3.5], [5.5, 3.5], [5.5, 7], [0, 7]]],
    ['Bedroom', [[5.5, 3.5], [9, 3.5], [9, 7], [5.5, 7]]],
  ]),
  obstructions: obstructions([[-12, -20, 21, -20, 9]]),
  underlay: underlay(),
};

// About 4 x 10 m. The only window wall is the short end at y = 10, which faces north-east
// (the top of the drawing points 45 degrees east of north). Bathroom box at the entrance end.
const deepStudio = {
  version: 1,
  name: 'Deep single-aspect studio',
  site: { lat: 41.8781, lon: -87.6298, timeZone: 'America/Chicago' },
  northDeg: 45,
  ceilingHeight: 2.7,
  displayUnits: 'imperial',
  walls: walls([
    [0, 0, 2, 0], [2, 0, 4, 0],
    [4, 0, 4, 10],
    [4, 10, 3.8, 10], [2.1, 10, 1.9, 10], [0.2, 10, 0, 10],
    [0, 10, 0, 2.4], [0, 2.4, 0, 0],
    // bathroom, doorway between x = 0.6 and 1.5
    [2, 0, 2, 2.4], [0, 2.4, 0.6, 2.4], [1.5, 2.4, 2, 2.4],
  ]),
  windows: windows([
    [3.8, 10, 2.1, 10, 0.6, 2.4], [1.9, 10, 0.2, 10, 0.6, 2.4],
  ]),
  rooms: rooms([
    ['Studio', [[2, 0], [4, 0], [4, 10], [0, 10], [0, 2.4], [2, 2.4]]],
    ['Bathroom', [[0, 0], [2, 0], [2, 2.4], [0, 2.4]]],
  ]),
  obstructions: [],
  underlay: underlay(),
};

// About 7 x 8 m. Living room and bedroom windows open south-west onto a courtyard; a building
// 18 m high stands 9 m beyond them. Bedroom, bath and entry share the narrow west strip.
const courtyard1BR = {
  version: 1,
  name: 'Courtyard 1BR',
  site: { lat: 41.3874, lon: 2.1686, timeZone: 'Europe/Madrid' },
  northDeg: 20,
  ceilingHeight: 3,
  displayUnits: 'metric',
  walls: walls([
    // courtyard facade (y = 0)
    [0, 0, 0.6, 0], [2.4, 0, 3, 0], [3, 0, 3.6, 0], [6.4, 0, 7, 0],
    // east and north
    [7, 0, 7, 8], [7, 8, 3, 8], [3, 8, 0, 8],
    // west
    [0, 8, 0, 6.5], [0, 6.5, 0, 4.5], [0, 4.5, 0, 0],
    // partition between the west strip and the living room, doorways at y 2.8-3.7 and 6.8-7.7
    [3, 0, 3, 2.8], [3, 3.7, 3, 4.5], [3, 4.5, 3, 6.5], [3, 6.5, 3, 6.8], [3, 7.7, 3, 8],
    // bedroom / bath wall, bath / entry wall with the bath door at x 0.5-1.4
    [0, 4.5, 3, 4.5], [0, 6.5, 0.5, 6.5], [1.4, 6.5, 3, 6.5],
  ]),
  windows: windows([
    [0.6, 0, 2.4, 0, 0.9, 2.5],
    [3.6, 0, 6.4, 0, 0.2, 2.5],
  ]),
  rooms: rooms([
    ['Bedroom', [[0, 0], [3, 0], [3, 4.5], [0, 4.5]]],
    ['Bathroom', [[0, 4.5], [3, 4.5], [3, 6.5], [0, 6.5]]],
    ['Entry', [[0, 6.5], [3, 6.5], [3, 8], [0, 8]]],
    ['Living room', [[3, 0], [7, 0], [7, 8], [3, 8]]],
  ]),
  obstructions: obstructions([[-6, -9, 13, -9, 18]]),
  underlay: underlay(),
};

export const presets = [cornerLoft, deepStudio, courtyard1BR];
