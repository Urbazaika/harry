import axios from 'axios';

export interface Emoji {
  title: string;
  emoji: string;
  keywords: string; 
}

const API_URL = 'http://localhost:3000/api/emojis';

export async function fetchEmojis(query: string): Promise<Emoji[]> {
  try {
    const res = await axios.get<Emoji[]>(API_URL, {
      params: query ? { q: query } : undefined,
    });
    return res.data;
  } catch (err) {
    throw new Error(
      axios.isAxiosError(err) && err.response
        ? `Ошибка сервера: ${err.response.status}`
        : 'Не удалось подключиться к серверу. Проверьте, запущен ли он (start.bat).'
    );
  }
}