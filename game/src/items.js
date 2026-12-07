// Inventory items for The Clockwork Lighthouse: what each item is, how it
// is drawn in the inventory strip, and what it combines into.
// Use rules live in puzzles.js; this file only defines the items.
export const ITEMS = {
  brassKey: {
    id: 'brassKey',
    name: 'Brass Key',
    blurb: 'A small brass key, warm from the lighthouse wall.',
    color: '#d9a441',
  },
  oilCan: {
    id: 'oilCan',
    name: 'Oil Can',
    blurb: 'A dented can, sloshing with lamp oil.',
    color: '#7a8a99',
  },
  lensCloth: {
    id: 'lensCloth',
    name: 'Lens Cloth',
    blurb: 'A soft cloth, made for polishing glass.',
    color: '#e8ddc4',
  },
  oiledCloth: {
    id: 'oiledCloth',
    name: 'Oiled Cloth',
    blurb: 'Cloth damp with oil. It cuts through grime fast.',
    color: '#b8a86a',
  },
  gearSmall: {
    id: 'gearSmall',
    name: 'Small Gear',
    blurb: 'A small brass gear, teeth still sharp.',
    color: '#d9a441',
  },
  gearMedium: {
    id: 'gearMedium',
    name: 'Medium Gear',
    blurb: 'A medium brass gear from the clockwork.',
    color: '#c98f2e',
  },
  gearLarge: {
    id: 'gearLarge',
    name: 'Large Gear',
    blurb: 'A large brass gear, heavy in the hand.',
    color: '#b57d22',
  },
  matches: {
    id: 'matches',
    name: 'Matches',
    blurb: 'A box of matches, dry as tinder.',
    color: '#a8442f',
  },
};

// Combine table: two item ids (either order) make a third item.
// The one combine in the game: oil on the cloth makes an oiled cloth,
// which cleans the lens in a single wipe.
export const COMBINES = {
  'lensCloth+oilCan': 'oiledCloth',
  'oilCan+lensCloth': 'oiledCloth',
};

export function combineKey(firstId, secondId) {
  return `${firstId}+${secondId}`;
}

export function findCombine(firstId, secondId) {
  return COMBINES[combineKey(firstId, secondId)] || null;
}

export function makeItem(itemId) {
  const def = ITEMS[itemId];
  return { id: def.id, name: def.name, blurb: def.blurb, color: def.color };
}

// Draw a little icon for an item inside a square of the given size.
export function drawItemIcon(ctx, item, x, y, size) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  ctx.save();
  ctx.translate(cx, cy);
  if (item.id === 'brassKey') {
    ctx.strokeStyle = '#8a6414';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-size * 0.16, -size * 0.1, size * 0.16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-size * 0.02, 0);
    ctx.lineTo(size * 0.32, size * 0.22);
    ctx.moveTo(size * 0.2, size * 0.1);
    ctx.lineTo(size * 0.2, size * 0.28);
    ctx.moveTo(size * 0.3, size * 0.18);
    ctx.lineTo(size * 0.3, size * 0.34);
    ctx.stroke();
  } else if (item.id === 'oilCan') {
    ctx.fillStyle = '#5d6b7a';
    ctx.fillRect(-size * 0.28, -size * 0.1, size * 0.5, size * 0.42);
    ctx.fillStyle = '#8a99a8';
    ctx.fillRect(-size * 0.28, -size * 0.22, size * 0.3, size * 0.14);
    ctx.strokeStyle = '#3a4550';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(size * 0.2, -size * 0.05);
    ctx.lineTo(size * 0.36, -size * 0.28);
    ctx.stroke();
  } else if (item.id === 'lensCloth' || item.id === 'oiledCloth') {
    ctx.fillStyle = item.id === 'oiledCloth' ? '#b8a86a' : '#efe6c8';
    ctx.beginPath();
    ctx.moveTo(-size * 0.3, -size * 0.2);
    ctx.quadraticCurveTo(0, -size * 0.38, size * 0.3, -size * 0.18);
    ctx.quadraticCurveTo(size * 0.36, size * 0.1, size * 0.18, size * 0.3);
    ctx.quadraticCurveTo(-size * 0.1, size * 0.36, -size * 0.3, size * 0.12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#8a7d55';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (item.id === 'gearSmall' || item.id === 'gearMedium' || item.id === 'gearLarge') {
    const r = item.id === 'gearSmall' ? size * 0.22 : item.id === 'gearMedium' ? size * 0.28 : size * 0.34;
    drawGearShape(ctx, 0, 0, r, 8);
  } else if (item.id === 'matches') {
    ctx.fillStyle = '#7a2f22';
    ctx.fillRect(-size * 0.3, -size * 0.18, size * 0.6, size * 0.36);
    ctx.fillStyle = '#e8ddc4';
    ctx.fillRect(-size * 0.3, -size * 0.05, size * 0.6, size * 0.1);
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(size * 0.05, -size * 0.3, size * 0.08, size * 0.18);
  }
  ctx.restore();
}

export function drawGearShape(ctx, cx, cy, radius, teeth) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#d9a441';
  ctx.strokeStyle = '#8a6414';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
    const a3 = ((i + 1) / teeth) * Math.PI * 2;
    ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
    ctx.lineTo(Math.cos(a2) * radius * 1.22, Math.sin(a2) * radius * 1.22);
    ctx.lineTo(Math.cos(a3) * radius, Math.sin(a3) * radius);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#8a6414';
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
