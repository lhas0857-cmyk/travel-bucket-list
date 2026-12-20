'use client';

import { use } from 'react';
import Link from 'next/link';
import { places } from '../../data';

export default function PlaceDetail({ params }) {
  const { id } = use(params);
  const place = places.find((p) => p.id === Number(id));

  if (!place) {
    return (
      <div className="empty">
        <p>해당 여행지를 찾을 수 없습니다.</p>
        <Link href="/" className="back-btn">← 목록으로 돌아가기</Link>
      </div>
    );
  }

  return (
    <>
      <Link href="/" className="back-btn">← 목록으로 돌아가기</Link>
      <div className="detail">
        <h1>{place.name}</h1>
        <div className="meta-row">
          <span className={`badge ${place.location === '국내' ? 'domestic' : 'abroad'}`}>
            {place.location}
          </span>
          <span className="badge">{place.category}</span>
          <span className="stars">{'★'.repeat(place.rating)}</span>
        </div>
        <p>
          <strong>상태:</strong>{' '}
          {place.status === 'visited' ? '✅ 다녀온 곳' : '🤍 가고 싶은 곳'}
        </p>
        <p>{place.description}</p>
        <div className="recommend">
          <strong>추천 스팟</strong>
          <p style={{ marginTop: '0.4rem', marginBottom: 0 }}>{place.recommend}</p>
        </div>
      </div>
    </>
  );
}
