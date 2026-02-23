import { Character, CharacterEdit } from './models/index.js';
import { mockCharacters } from './mock-data.js';

let characters = [...mockCharacters]

export const getCharacterList = async (): Promise<Character[]> => characters;

export const getCharacter = async (id: number): Promise<Character> => {
  const character = characters.find((character) => character.id === id);
  if (!character) {
    throw new Error('Character not found');
  }
  return character;
};

export const updateCharacterBestSentence = async (characterEdit: CharacterEdit): Promise<void> => {
  const characterIndex = characters.findIndex((character) => character.id === characterEdit.id);
  
  if (characterIndex === -1) {
    throw new Error('Character not found');
  }
  characters[characterIndex] = {
    ...characters[characterIndex],
    bestSentence: characterEdit.bestSentence,
  };
};