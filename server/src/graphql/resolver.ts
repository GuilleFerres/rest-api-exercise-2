import { getCharacterList, getCharacter, updateCharacterBestSentence } from '../db/index.js';
import { Character, CharacterEdit } from '../db/models/index.js';

interface SaveCharacterArgs {
    character: CharacterEdit;
}  

export const resolvers = {
    characters: async (): Promise<Character[]> => {
        const characterList = await getCharacterList();
        return characterList;
    }, 
    character: async (args: { id: string }): Promise<Character> => {
        const character = await getCharacter(parseInt(args.id));
        return character;
    },
    saveCharacterBestSentence: async (args: SaveCharacterArgs): Promise<boolean> => {
        const incoming = args.character as any;
        const characterEdit: CharacterEdit = {
            id: typeof incoming.id === 'string' ? parseInt(incoming.id) : incoming.id,
            bestSentence: incoming.bestSentence,
        };

        await updateCharacterBestSentence(characterEdit);
        return true;
    }
};