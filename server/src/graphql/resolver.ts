import { getCharacterList } from '../db/index.js';
import { Character } from '../db/models/index.js';

export const resolvers = {
    characters: async (): Promise<Character[]> => {
        const characterList = await getCharacterList();
        return characterList;
    }

}