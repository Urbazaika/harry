import { useEffect, useMemo, useState } from 'react';
import { fetchCharacters, type HpCharacter } from '../api/hpApi';

const SCHOOLS = ['Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'];
const PRIORITY = ['Hermione Granger', 'Draco Malfoy'];

export default function CharacterFinder() {
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [characters, setCharacters] = useState<HpCharacter[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchCharacters(name)
      .then((d) => { if (!cancelled) setCharacters(d); })
      .catch((e: Error) => { if (!cancelled) setError(e.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [name]);

  const visible = useMemo(() => {

    const filtered = school
      ? characters.filter((c) => c.house === school)
      : characters;


    const sorted = [...filtered].sort((a, b) => {
      const ia = PRIORITY.indexOf(a.name);
      const ib = PRIORITY.indexOf(b.name);
      if (ia !== -1 && ib !== -1) return ia - ib; 
      if (ia !== -1) return -1;                    
      if (ib !== -1) return 1;                     
      return 0;                                 
    });

    return sorted.slice(0, 2);
  }, [characters, school]);

  return (
    <div className="hp">
      <div className="hp__inner">
        <header className="hero">
          <h1 className="hero__title">Harry Potter</h1>
          <p className="hero__subtitle">View all characters from the Harry Potter universe</p>
        </header>

        <div className="filters">
          <label className="field">
            <span className="field__label">Name</span>
            <input
              className="field__input"
              type="text"
              placeholder="Hermione"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="field">
            <span className="field__label">School</span>
            <select
              className="field__select"
              value={school}
              onChange={(e) => setSchool(e.target.value)}
            >
              <option value="">Choose one</option>
              {SCHOOLS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <hr className="hp__divider" />

      <div className="hp__inner">
        {loading && <p className="status">Загрузка...</p>}
        {error && <p className="status status--error">{error}</p>}
        {!loading && !error && visible.length === 0 && (
          <p className="status">Персонажи не найдены</p>
        )}
        {!loading && !error && visible.length > 0 && (
          <section className="cards">
            {visible.map((c) => (
              <article className="card" key={c.id}>
                {c.image && (
                  <img className="card__img" src={c.image} alt={c.name} />
                )}
                <div className="card__body">
                  <h3 className="card__name">{c.name}</h3>
                  <p className="card__row">Actor: {c.actor ?? '—'}</p>
                  <p className="card__row">Gender: {c.gender ?? '—'}</p>
                  <p className="card__row">House: {c.house ?? '—'}</p>
                  <p className="card__row">Wand core: {c.wand?.core ?? '—'}</p>
                  <p className="card__row">Alive: {c.is_alive ? 'yes' : 'no'}</p>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}