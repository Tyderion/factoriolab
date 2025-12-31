import fs from 'fs';
import { data } from 'src/app/models/app-data';

import { DefaultsJson } from '~/models/data/defaults';
import { ModData } from '~/models/data/mod-data';

import { getJsonData } from './helpers/file.helpers';

export function updateDefaultsForMod(modId: string): void {
  const modPath = `./src/data/${modId}`;
  const modDataPath = `${modPath}/data.json`;
  const modDefaultsPath = `${modPath}/defaults.json`;
  const modData = getJsonData(modDataPath) as ModData;
  const modDefaults = getJsonData(modDefaultsPath) as DefaultsJson | null;
  if (modDefaults) {
    modData.defaults = modDefaults;
  }
  fs.writeFileSync(modDataPath, JSON.stringify(modData));
}

// When run directly, process all mods
if (require.main === module) {
  data.mods.forEach((mod) => updateDefaultsForMod(mod.id));
}
