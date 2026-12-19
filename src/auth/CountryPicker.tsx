import { useRef, useState } from 'react';
import type { Country } from '../lib/types';

function Flag({ country }: { country: Country }) {
  const [failed, setFailed] = useState(false);
  return country.flag_url && !failed
    ? <img className="country-flag" src={country.flag_url} alt="" width={26} height={18} onError={() => setFailed(true)} />
    : <span className="country-flag country-flag-code" aria-hidden="true">{country.iso2}</span>;
}

export function CountryPicker({ countries, value, loading, onChange }: {
  countries: Country[];
  value: string;
  loading: boolean;
  onChange: (id: string) => void;
}) {
  const picker = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  const [search, setSearch] = useState('');
  const selected = countries.find((country) => String(country.id) === value);
  const filtered = countries.filter((country) => country.name.toLowerCase().includes(search.trim().toLowerCase()));

  function close() {
    trigger.current?.focus();
    if (picker.current) picker.current.open = false;
    setSearch('');
  }

  return (
    <div className="field">
      <span className="field-label">Country</span>
      {loading ? <button type="button" className="field-input" disabled>Loading countries…</button> : (
        <details className="country-picker" ref={picker} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.open = false;
            setSearch('');
          }
        }} onKeyDown={(event) => {
          if (event.key === 'Escape' && picker.current?.open) {
            event.preventDefault();
            close();
          }
        }}>
          <summary className="field-select" ref={trigger} aria-label={'Country, ' + (selected?.name ?? 'select your country')}>
            {selected && <Flag key={selected.id} country={selected} />}
            {selected?.name ?? 'Select your country'}
          </summary>
          <div className="country-menu">
            <input className="field-input" type="search" aria-label="Search countries" placeholder="Search countries"
              value={search} onChange={(event) => setSearch(event.target.value)} />
            <ul aria-label="Countries">
              {filtered.map((country) => (
                <li key={country.id}>
                  <button type="button" aria-pressed={country.id === selected?.id} onClick={() => {
                    onChange(String(country.id));
                    close();
                  }}>
                    <Flag country={country} /> {country.name}
                  </button>
                </li>
              ))}
            </ul>
            {filtered.length === 0 && <p role="status">No countries found.</p>}
          </div>
        </details>
      )}
    </div>
  );
}
