import React, { useState } from 'react';
import { Search, MapPin, DollarSign, Filter } from 'lucide-react';

const JobSearch = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({ query, location });
  };

  return (
    <div className="glass-panel" style={styles.container}>
      <form onSubmit={handleSearch} style={styles.form}>
        
        <div style={styles.inputGroup}>
          <Search size={18} color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="Search keywords (e.g., Frontend, Product)" 
            style={styles.input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div style={styles.divider} />

        <div style={styles.inputGroup}>
          <MapPin size={18} color="var(--text-secondary)" />
          <select 
            style={styles.select}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">All Locations</option>
            <option value="Beijing">Beijing</option>
            <option value="Shanghai">Shanghai</option>
            <option value="Guangzhou">Guangzhou</option>
            <option value="Shenzhen">Shenzhen</option>
          </select>
        </div>

        <button type="submit" style={styles.searchBtn}>
          Execute Scan
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    padding: '0.75rem',
    marginBottom: '1.5rem',
  },
  form: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  inputGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    flex: 1,
    padding: '0 0.5rem',
  },
  input: {
    flex: 1,
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--text-primary)',
    fontSize: '0.875rem',
    outline: 'none',
  },
  select: {
    flex: 1,
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--text-primary)',
    fontSize: '0.875rem',
    outline: 'none',
    cursor: 'pointer',
  },
  divider: {
    width: '1px',
    height: '24px',
    backgroundColor: 'var(--border-light)',
  },
  searchBtn: {
    backgroundColor: 'var(--accent-agent)',
    color: '#000',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    fontSize: '0.875rem',
    fontWeight: '600',
    transition: 'opacity 0.2s',
  }
};

export default JobSearch;
