import { Character } from './character.api-model';
import { Lookup } from '#common/models';
import { mockCities, mockCharacterCollection } from './character.mock-data';
import { graphql } from '#core/api';

interface GetCharacterResponse { 
  character: Character;
}

export const getCharacter = async (id: number): Promise<Character> => {
  const query = `
    query ($id: ID!) {
      character(id: $id) {
        id
        name
        status
        species
        type
        gender
        origin {
          name
          url
        }
        location {
          name
          url
        }
        image
        episode
        bestSentence
        url
        created
      }
    }
  `;

  const { character } = await graphql<GetCharacterResponse>({ query, variables: { id } });
  return character;
};


export const saveCharacter = async (character: Character): Promise<boolean> => {
  const mutation = `
    mutation ($character: CharacterInput!) {
      saveCharacterBestSentence(character: $character)
    }
  `;

  const response = await graphql<{ saveCharacterBestSentence: boolean }, { character: { id: number; bestSentence: string } }>({
    query: mutation,
    variables: { character: { id: character.id, bestSentence: character.bestSentence } },
  });

  return response.saveCharacterBestSentence;
};
