const HEAD_VARIANTS = Object.freeze([
  { id: 'original-square', shape: 'original', roundness: 8 },
  { id: 'original-standard', shape: 'original', roundness: 50 },
  { id: 'original-round', shape: 'original', roundness: 92 },
  { id: 'flower-4', shape: 'flower', shapeOptions: { petals: 4 } },
  { id: 'flower-5', shape: 'flower', shapeOptions: { petals: 5 } },
  { id: 'flower-6', shape: 'flower', shapeOptions: { petals: 6 } },
  { id: 'flower-7', shape: 'flower', shapeOptions: { petals: 7 } },
  { id: 'flower-8', shape: 'flower', shapeOptions: { petals: 8 } },
  { id: 'polygon-3', shape: 'polygon', shapeOptions: { sides: 3 } },
  { id: 'polygon-4', shape: 'polygon', shapeOptions: { sides: 4 } },
  { id: 'polygon-5', shape: 'polygon', shapeOptions: { sides: 5 } },
  { id: 'polygon-6', shape: 'polygon', shapeOptions: { sides: 6 } },
  { id: 'pillow', shape: 'pillow' },
  { id: 'cloud', shape: 'cloud' },
  { id: 'ghost', shape: 'ghost' },
  { id: 'bot', shape: 'bot' },
  { id: 'fire', shape: 'fire' },
  { id: 'cat', shape: 'cat' },
  { id: 'water', shape: 'water' },
  { id: 'alien', shape: 'alien' },
  { id: 'helmet', shape: 'helmet' },
  { id: 'retro-bot', shape: 'retro-bot' }
]);

const PALETTES = Object.freeze([
  { color: '#A9BCFF', eyeColor: '#242B45' },
  { color: '#F1B58F', eyeColor: '#4A2E24' },
  { color: '#8DD8EA', eyeColor: '#1F414A' },
  { color: '#9FD7BA', eyeColor: '#233E31' },
  { color: '#EFA6C2', eyeColor: '#4B2839' },
  { color: '#C7B6F2', eyeColor: '#35264F' },
  { color: '#F1C56E', eyeColor: '#4B351B' },
  { color: '#F09A8B', eyeColor: '#492821' }
]);

const groups = new Map();

function shuffle(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function createGroup() {
  return {
    assignments: new Map(),
    shapeBag: [],
    colorBag: [],
    usedPalettesByShape: new Map()
  };
}

function getGroup(groupKey) {
  const key = String(groupKey || 'default');
  if (!groups.has(key)) groups.set(key, createGroup());
  return groups.get(key);
}

function refillShapes(group) {
  group.shapeBag = shuffle(HEAD_VARIANTS.map((_, index) => index));
}

function refillColors(group) {
  group.colorBag = shuffle(PALETTES.map((_, index) => index));
}

export function resolveAvatarAppearance(identity, groupKey = 'default') {
  const group = getGroup(groupKey);
  const key = String(identity || 'avatar-0');
  const assigned = group.assignments.get(key);
  if (assigned) return assigned;

  if (!group.shapeBag.length) refillShapes(group);
  if (!group.colorBag.length) refillColors(group);

  const head = HEAD_VARIANTS[group.shapeBag.pop()];
  const usedPalettes = group.usedPalettesByShape.get(head.id) || new Set();
  let availablePalettes = PALETTES
    .map((_, index) => index)
    .filter(index => !usedPalettes.has(index));
  if (!availablePalettes.length) {
    usedPalettes.clear();
    availablePalettes = PALETTES.map((_, index) => index);
  }

  const preferredPalette = group.colorBag.pop();
  const paletteIndex = availablePalettes.includes(preferredPalette)
    ? preferredPalette
    : availablePalettes[Math.floor(Math.random() * availablePalettes.length)];
  group.colorBag = group.colorBag.filter(index => index !== paletteIndex);
  usedPalettes.add(paletteIndex);
  group.usedPalettesByShape.set(head.id, usedPalettes);
  const palette = PALETTES[paletteIndex];
  const appearance = Object.freeze({
    ...head,
    id: `${head.id}-${paletteIndex + 1}`,
    shapeOptions: Object.freeze({ ...(head.shapeOptions || {}) }),
    ...palette
  });
  group.assignments.set(key, appearance);
  return appearance;
}

export function resetAvatarAssignments(groupKey) {
  if (groupKey == null) groups.clear();
  else groups.delete(String(groupKey));
}
