import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Mahiru Okita', description: 'UI/UX designer and creator' };
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="ja"><body>{children}</body></html>}