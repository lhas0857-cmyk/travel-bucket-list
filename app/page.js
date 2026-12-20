'use client';

import { useState, useEffect } from 'react';
import { places } from './data';
import PlaceCard from '../components/PlaceCard';

export default function Home() {
  const [keyword, setKeyword] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [sort, setSort] = useState('default');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(timer);
  }, []);

  let filtered = places
    .filter((p) => locationFilter === 'all' || p.location === locationFilter)
    .filter((p) => p.name.includes(keyword.trim()) || p.description.includes(keyword.trim()));

  if (sort === 'rating') {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  } else if (sort === 'name') {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name, 'ko'));
  }

  const total = places.length;
  const visitedCount = places.filter((p) => p.status === 'visited').length;
  const progress = Math.round((visitedCount / total) * 100);

  if (loading) {
    return <div className="loading">여행지를 불러오는 중...</div>;
  }

  return (
    <>
      <h1>🌍 나의 여행 버킷리스트</h1>
      <p className="subtitle">국내외 가고 싶은 곳과 다녀온 곳을 기록해보세요</p>

      <div className="stats">
        <span>전체 {total}곳</span>
        <span>다녀온 곳 {visitedCount}곳</span>
        <span>진행률 {progress}%</span>
      </div>

      <div className="controls">
        <input
          className="search"
          type="text"
          placeholder="여행지 검색..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <div className="tabs">
          {[
            { key: 'all', label: '전체' },
            { key: '국내', label: '🇰🇷 국내' },
            { key: '해외', label: '✈️ 해외' },
          ].map((tab) => (
            <button
              key={tab.key}
              className={`tab ${locationFilter === tab.key ? 'active' : ''}`}
              onClick={() => setLocationFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tabs">
          {[
            { key: 'default', label: '기본순' },
            { key: 'rating', label: '별점순' },
            { key: 'name', label: '이름순' },
          ].map((tab) => (
            <button
              key={tab.key}
              className={`tab ${sort === tab.key ? 'active' : ''}`}
              onClick={() => setSort(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <p style={{ marginBottom: '0.9rem', color: '#666', fontSize: '0.9rem' }}>
        검색 결과 <b>{filtered.length}</b>곳
      </p>

      {filtered.length === 0 ? (
        <div className="empty">조건에 맞는 여행지가 없습니다.</div>
      ) : (
        <div className="grid">
          {filtered.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      )}
    </>
  );
}