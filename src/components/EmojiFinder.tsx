import { useEffect, useState } from 'react';
import { fetchEmojis, type Emoji } from '../api/emojiApi';

export default function EmojiFinder() {
  const [query, setQuery] = useState('');
  const [emojis, setEmojis] = useState<Emoji[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchEmojis(query)
      .then((data) => { if (!cancelled) setEmojis(data); })
      .catch((e: Error) => { if (!cancelled) setError(e.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [query]);

  return (
    <main className="content">
      <input
        className="search"
        type="text"
        placeholder="Placeholder"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p className="status">Загрузка...</p>}
      {error && <p className="status status--error">{error}</p>}

      {!loading && !error && emojis.length === 0 && (
        <p className="status">Эмодзи не найдены</p>
      )}

      {!loading && !error && emojis.length > 0 && (
        <section className="cards">
          {emojis.map((e, i) => (
            <article className="card" key={i}>
              <span className="card__emoji">{e.emoji}</span>
              <h3 className="card__name">{e.title}</h3>
              <p className="card__desc">{e.keywords}</p>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}