export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  bestSentence?: string;
  url: string;
  created: string;
}

export interface CharacterListResponse {
  info: {
    count: number;
  };
  results: Character[];
}

export interface CharacterEdit {
  id: number;
  bestSentence: string;
}
