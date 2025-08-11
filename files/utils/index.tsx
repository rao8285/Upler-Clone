import { EN } from "./EN";
import { DH } from "./DH";




export  {EN, DH}

export const Languages = {
    en: 'English',
    dh: 'Dutch'
}

export const replaceWithUnderscore = (input: string) => {
  return input.replace(/[^a-zA-Z]/g, '_');
};

