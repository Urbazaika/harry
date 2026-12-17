import axios from 'axios';

export interface HpCharacter {
  id: string;
  name: string;
  house: string | null;
  image: string | null;
  actor: string | null;
  gender: string | null;
  wand: { wood: string | null; core: string | null } | null;
  is_alive: boolean;
}

const API_URL = 'https://hp-api.onrender.com/api/characters';

export async function fetchCharacters(name: string): Promise<HpCharacter[]> {
  try {
    const res = await axios.get<HpCharacter[]>(API_URL, {
      params: name ? { name } : undefined,
    });
    return res.data;
  } catch (err) {
    throw new Error(
      axios.isAxiosError(err) && err.response
        ? `Ошибка сервера: ${err.response.status}`
        : 'Не удалось загрузить персонажей.'
    );
  }
}