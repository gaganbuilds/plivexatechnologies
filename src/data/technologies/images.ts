import manifest from './photoManifest.json';

interface PhotoEntry {
  local: string;
  sourceUrl: string;
  title: string;
}

type ManifestMap = Record<
  string,
  {
    hero: PhotoEntry;
    overview: PhotoEntry;
    uc1: PhotoEntry;
    uc2: PhotoEntry;
    uc3: PhotoEntry;
  }
>;

export const TECHNOLOGY_IMAGE_MANIFEST = manifest as ManifestMap;
