'use client';

import Link from 'next/link';

export default function PlaceCard({ place }) {
  return (
    <Link href={`/place/${place.id}`}>
      <div className="card">
        <h3>
          {place.name}
          {place.rating === 5 && <span className="badge best">BEST</span>}
        </h3>
        <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.3rem' }}>
          <span className={`badge ${place.location === '국내' ? 'domestic' : 'abroad'}`}>
            {place.location}
          </span>
          <span className="meta">{place.category}</span>
        </div>
        <p className="meta">{place.description.slice(0, 42)}...</p>
        <p className="stars">{'★'.repeat(place.rating)}</p>
        <div className={`status-btn ${place.status === 'visited' ? 'visited' : ''}`}>
          {place.status === 'visited' ? '✅ 다녀옴' : '🤍 가고 싶음'}
        </div>
      </div>
    </Link>
  );
}
