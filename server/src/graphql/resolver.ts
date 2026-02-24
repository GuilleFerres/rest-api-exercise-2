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
    },
    searchCharacters: async (args: { query: string }): Promise<Character[]> => {
        const characterList = await getCharacterList();

        if (!args.query) return characterList;

        const params = new URLSearchParams(args.query);
        const name = params.get('name');
        const species = params.get('species');
        const type = params.get('type');
        const status = params.get('status');
        const gender = params.get('gender');

        return characterList.filter((character) => {
            if (name && !character.name.toLowerCase().includes(name.toLowerCase())) return false;
            if (species && !character.species.toLowerCase().includes(species.toLowerCase())) return false;
            if (type && !character.type.toLowerCase().includes(type.toLowerCase())) return false;
            if (status && character.status.toLowerCase() !== status.toLowerCase()) return false;
            if (gender && character.gender.toLowerCase() !== gender.toLowerCase()) return false;
            return true;
        });
    }
};