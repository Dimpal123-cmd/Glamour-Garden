'use client';
import { useState } from 'react';

export default function SearchBox() {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState([]);

  const handleSearch = async () => {
    const res = await fetch(`/api/search?category=${query}`);
    const data = await res.json();
    setItems(data.items || []);
  };

  return (
    <div style={{ padding: '1rem' }}>
      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          placeholder="Enter category name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: '0.5rem', flex: 1 }}
        />
        <button onClick={handleSearch} style={{ padding: '0.5rem 1rem' }}>
          Search
        </button>
      </div>

      {items.length === 0 && <p>No items found.</p>}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1rem',
        }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
              background: '#fff',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              style={{ width: '100%', height: '180px', objectFit: 'cover' }}
            />
            <div style={{ padding: '1rem' }}>
              <h3 style={{ margin: '0 0 0.5rem' }}>{item.title}</h3>
              <p style={{ margin: 0, fontWeight: 'bold' }}>${item.price}</p>
              <p style={{ margin: '0.25rem 0', fontSize: '0.9rem' }}>
                Rating: ⭐ {item.rating}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
