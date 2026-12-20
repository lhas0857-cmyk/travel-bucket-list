import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: '여행 버킷리스트',
  description: '국내외 여행지를 기록하고 관리하는 버킷리스트',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
