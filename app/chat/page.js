'use client';

import { useState, useRef, useEffect } from 'react';
import { places } from '../data';

function getBotReply(input) {
  const text = input.trim().toLowerCase();

  if (!text) return '무엇을 도와드릴까요?';

  if (text.includes('안녕') || text.includes('헬로') || text.includes('hi')) {
    return '안녕하세요! 여행 추천 챗봇입니다. 국내/해외, 자연, 도시 등 원하는 조건을 말씀해주세요.';
  }

  if (text.includes('국내')) {
    const list = places.filter((p) => p.location === '국내').map((p) => p.name);
    return `국내 여행지로는 ${list.join(', ')} 등이 있어요. 더 자세히 알고 싶은 곳이 있나요?`;
  }

  if (text.includes('해외')) {
    const list = places.filter((p) => p.location === '해외').map((p) => p.name);
    return `해외 추천 여행지는 ${list.join(', ')} 입니다.`;
  }

  if (text.includes('자연') || text.includes('힐링')) {
    const list = places.filter((p) => p.category === '자연').map((p) => p.name);
    return `자연/힐링 여행지로는 ${list.join(', ')}를 추천해요.`;
  }

  if (text.includes('도시')) {
    const list = places.filter((p) => p.category === '도시').map((p) => p.name);
    return `도시 여행지로는 ${list.join(', ')}가 인기 있습니다.`;
  }

  if (text.includes('추천') || text.includes('어디')) {
    const best = places.filter((p) => p.rating === 5).map((p) => p.name);
    return `별점 5점 받은 추천 여행지는 ${best.join(', ')}입니다!`;
  }

  if (text.includes('제주')) {
    return '제주도는 올레길과 한라산, 카페가 유명해요. 성산일출봉과 우도도 꼭 가보세요.';
  }

  if (text.includes('파리')) {
    return '파리는 에펠탑, 루브르 박물관, 몽마르트 등이 대표적입니다. 낭만적인 분위기를 즐기기 좋아요.';
  }

  if (text.includes('발리')) {
    return '발리는 우붓의 라이스 테라스와 해변으로 유명합니다. 휴양과 힐링에 좋은 곳이에요.';
  }

  return '죄송해요, 잘 이해하지 못했어요. "국내 추천", "해외", "자연 여행지" 같이 말씀해주세요.';
}

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: '안녕하세요! 여행 추천 챗봇입니다. 궁금한 여행지를 물어보세요.' },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { role: 'user', text }]);
    setInput('');

    setTimeout(() => {
      const reply = getBotReply(text);
      setMessages((prev) => [...prev, { role: 'bot', text: reply }]);
    }, 400);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const quickReplies = ['국내 추천', '해외 추천', '자연 여행지', '별점 높은 곳'];

  return (
    <>
      <h1>💬 여행 추천 챗봇</h1>
      <p className="subtitle">궁금한 여행지를 물어보세요</p>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-bubble ${msg.role}`}>
              {msg.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="quick-replies">
          {quickReplies.map((q) => (
            <button key={q} onClick={() => sendMessage(q)}>
              {q}
            </button>
          ))}
        </div>

        <form className="chat-input-area" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="메시지를 입력하세요..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit">전송</button>
        </form>
      </div>
    </>
  );
}
