import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { geoNaturalEarth1, geoContains } from 'd3-geo';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const world = require('world-atlas/countries-110m.json');
const countries = feature(world, world.objects.countries);

// Exclude Antarctica (ISO numeric 010) for the exact sleek framing in the reference map
const landFeatures = countries.features.filter((f) => String(f.id) !== '010');

const WIDTH = 1000;
const HEIGHT = 480;
const projection = geoNaturalEarth1()
  .fitExtent([[18, 12], [WIDTH - 18, HEIGHT - 12]], {
    type: 'FeatureCollection',
    features: landFeatures,
  });

const landCollection = { type: 'FeatureCollection', features: landFeatures };

// Hex-staggered dense grid gives a crisp modern tech map look like the reference image
const stepX = 8.4;
const stepY = 7.4;
const dots = [];
for (let row = 0; row * stepY < HEIGHT - 8; row++) {
  const y = 8 + row * stepY;
  const offset = row % 2 === 1 ? stepX / 2 : 0;
  for (let x = 8 + offset; x < WIDTH - 8; x += stepX) {
    const lonLat = projection.invert([x, y]);
    if (!lonLat || !Number.isFinite(lonLat[0]) || !Number.isFinite(lonLat[1])) continue;
    if (geoContains(landCollection, lonLat)) {
      dots.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
    }
  }
}

// Accurate coordinates for India hub + 10 client countries
const rawNodes = [
  { id: 'IN', name: 'India', region: 'Global HQ', tz: 'UTC+5:30', lon: 78.96, lat: 21.15, isHub: true, lx: 0, ly: 28, anchor: 'middle' },
  { id: 'CA', name: 'Canada', region: 'North America', tz: 'UTC-5', lon: -102.0, lat: 56.13, lx: 0, ly: -15, anchor: 'middle' },
  { id: 'US', name: 'USA', region: 'North America', tz: 'UTC-5 / -8', lon: -98.5, lat: 39.8, lx: 0, ly: -15, anchor: 'middle' },
  { id: 'GB', name: 'UK', region: 'Europe', tz: 'UTC+0', lon: -2.2, lat: 54.0, lx: -16, ly: 4, anchor: 'end' },
  { id: 'DE', name: 'Germany', region: 'Europe', tz: 'UTC+1', lon: 10.4, lat: 51.2, lx: 12, ly: -12, anchor: 'start' },
  { id: 'CH', name: 'Switzerland', region: 'Europe', tz: 'UTC+1', lon: 8.2, lat: 46.8, lx: 12, ly: 17, anchor: 'start' },
  { id: 'SA', name: 'Saudi Arabia', region: 'Middle East', tz: 'UTC+3', lon: 45.0, lat: 23.9, lx: -14, ly: 4, anchor: 'end' },
  { id: 'AE', name: 'UAE', region: 'Middle East', tz: 'UTC+4', lon: 54.5, lat: 24.3, lx: 12, ly: 5, anchor: 'start' },
  { id: 'JP', name: 'Japan', region: 'East Asia', tz: 'UTC+9', lon: 138.2, lat: 36.2, lx: 14, ly: 4, anchor: 'start' },
  { id: 'SG', name: 'Singapore', region: 'Southeast Asia', tz: 'UTC+8', lon: 103.8, lat: 1.35, lx: 14, ly: 5, anchor: 'start' },
  { id: 'AU', name: 'Australia', region: 'Oceania', tz: 'UTC+10', lon: 133.8, lat: -25.3, lx: 0, ly: -15, anchor: 'middle' },
];

const nodes = rawNodes.map(({ lon, lat, ...rest }) => {
  const [x, y] = projection([lon, lat]);
  return { ...rest, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
});

const outDir = path.resolve('src/data');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'worldDots.json'),
  JSON.stringify({ width: WIDTH, height: HEIGHT, dots, nodes })
);
console.log(`Generated ${dots.length} world dots and ${nodes.length} nodes -> src/data/worldDots.json`);
