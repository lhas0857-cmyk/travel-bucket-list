'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="navbar">
      <div className="logo">✈️ 여행 버킷리스트</div>
      <nav>
        <Link href="/" className={pathname === '/' ? 'active' : ''}>
          전체
        </Link>
        <Link href="/wishlist" className={pathname === '/wishlist' ? 'active' : ''}>
          가고 싶은 곳
        </Link>
        <Link href="/visited" className={pathname === '/visited' ? 'active' : ''}>
          다녀온 곳
        </Link>
        <Link href="/chat" className={pathname === '/chat' ? 'active' : ''}>
          여행 챗봇
        </Link>
      </nav>
    </header>
  );
}
