import { buildSchema as graphql } from 'graphql';

export const schema = graphql(`
  type Location {
    name: String!
    url: String!
  }

  type Character {
    id: ID!
    name: String!
    status: String!
    species: String!
    type: String!
    gender: String!
    origin: Location!
    location: Location!
    image: String!
    episode: [String]!
    url: String!
    created: String!
    bestSentence: String
  }

  type Query {
    characters: [Character!]!
    character(id: ID!): Character!
    searchCharacters(query: String!): [Character!]!
  }

  input CharacterInput {
    id: ID!
    bestSentence: String!
  }

  type Mutation {
    saveCharacterBestSentence(character: CharacterInput!): Boolean!
  }  
`);