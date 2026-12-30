// export interface VbrConfig {
//   apiKey: string
//   gameResolver?: string | (() => string)
//   teamResolver?: string | (() => string)
//   playerResolver?: string | (() => string)
// }

let config;

export function configureVbr(value) {
  config = value;
}

export function getVbrConfig() {
  if (!config) {
    throw new Error('A VBR nincs konfigurálva. Hívd meg a configureVbr függvényt.');
  }

  return config;
}
