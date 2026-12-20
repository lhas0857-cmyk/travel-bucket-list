'use client';

import { useState, useEffect } from 'react';
import { places } from '../data';
import PlaceCard from '../../components/PlaceCard';

export default function WishlistPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  const wishlist = places.filter((p) => p.status === 'wishlist');

  if (loading) {
    return <div className="loading">불러오는 중...</div>;
  }

  return (
    <>
      <h1>🤍 가고 싶은 곳</h1>
      <p className="subtitle">아직 방문하지 않은 여행지 목록입니다</p>

      {wishlist.length === 0 ? (
        <div className="empty">가고 싶은 곳이 아직 없습니다.</div>
      ) : (
        <>
          <p style={{ marginBottom: '1rem', color: '#666' }}>
            총 <b>{wishlist.length}</b>곳
          </p>
          <div className="grid">
            {wishlist.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
