// The railway photographs for the strip under the hero: every image in
// src/assets/photos, in file name order. Describe each in `about` below.
//
// Pick photos where the operator isn't the point: no readable logos, liveries
// or station names, so nobody reads the strip as a list of customers.
import type { ImageMetadata } from 'astro';

// File name → what the photo shows, and who took it.
const about: Record<string, { alt: string; by: string }> = {
  '01-yard.jpg': { alt: 'A freight yard at sunset, its tracks full of tank cars and wagons', by: 'Dmitrii Vaccinium' },
  '02-signal.jpg': { alt: 'A low red signal between two electrified tracks', by: 'Dayso' },
  '03-junction.jpg': { alt: 'Tracks and crossovers fanning out from a city station at dusk', by: 'Kubra Arslaner' },
  '04-wagons.jpg': { alt: 'A line of old freight wagons beside a single track', by: 'Michael Denning' },
  '05-turnouts.jpg': { alt: 'Electrified tracks splitting at a set of turnouts, seen from a bridge', by: 'Ricardo Resende' },
  '06-four-tracks.jpg': { alt: 'Four tracks seen from above, running side by side', by: 'Matheus Bardemaker' },
};

const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*.{png,jpg,jpeg,webp}',
  { eager: true },
);

export const photos = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => {
    const name = path.split('/').pop()!;
    return { src: mod.default, alt: about[name]?.alt ?? '', by: about[name]?.by };
  });

// Each photographer once, in the order their photos appear.
export const credits = [...new Set(photos.map((p) => p.by).filter(Boolean))];
