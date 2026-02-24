import { graphql } from '#core/api';
import { CharacterEntityApi } from './character-collection.api-model';
import { mockCharacterCollection } from './character-collection.mock-data';
import axios from 'axios';

let characterCollection = [...mockCharacterCollection];

const url = 'https://rickandmortyapi.com/api/character';

interface GetCharacterCollectionResponse {
  characters: CharacterEntityApi[];
}

export const getCharacterCollection = async (): Promise<CharacterEntityApi[]> => {
  const query = `
    query {
      characters {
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

  const { characters } = await graphql<GetCharacterCollectionResponse>({ query });

  return characters;
};

export const getCharacter = async (id: number): Promise<CharacterEntityApi> => {
  const { data } = await axios.get(`${url}/${id}`);

  if (!data) {
    throw new Error('Character not found');
  }
  return data as CharacterEntityApi;
}

export const searchCharacters = async (query: string): Promise<CharacterEntityApi[]> => {
  const queryString = `
    query ($query: String!) {
      searchCharacters(query: $query) {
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

  const { searchCharacters } = await graphql<{ searchCharacters: CharacterEntityApi[] }, { query: string }>({
    query: queryString,
    variables: { query },
  });

  return searchCharacters;
}
