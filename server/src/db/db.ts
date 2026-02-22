import { Character } from './models/index.js';
import { mockCharacters } from './mock-data.js';

let characters = [...mockCharacters]
export const getCharacterList = async (): Promise<Character[]> => characters;