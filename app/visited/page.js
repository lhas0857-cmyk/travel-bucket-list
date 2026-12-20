'use client';

import { useState, useEffect } from 'react';
import { places } from '../data';
import PlaceCard from '../../components/PlaceCard';

export default function VisitedPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  const visited = places.filter((p) => p.status === 'visited');

  if (loading) {
    return <div className="loading">불러오는 중...</div>;
  }

  return (
    <>
      <h1>✅ 다녀온 곳</h1>
      <p className="subtitle">이미 방문한 여행지 목록입니다</p>

      {visited.length === 0 ? (
        <div className="empty">아직 다녀온 곳이 없습니다.</div>
      ) : (
        <>
          <p style={{ marginBottom: '1rem', color: '#666' }}>
            총 <b>{visited.length}</b>곳
          </p>
          <div className="grid">
            {visited.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
