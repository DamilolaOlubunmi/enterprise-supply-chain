import React from 'react';
// Importing the Link component to enable fast, single-page navigation
import Link from 'next/link';

export default function RootLayout({
 children,
}: {
 children: React.ReactNode;
}) {
 return (
 <html lang="en">
 <body style={{ fontFamily: 'sans-serif', margin: 0, padding: '20px' }}>

 <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '20px' }}>
    <h1>Enterprise Supply Chain Dashboard</h1>

    {/* Navigation bar containing links to our routes */}
    <nav style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>

      {/* Link to the home page (/) */}
      <Link href="/" style={{ color: '#0070f3', textDecoration: 'none' }}>
        Dashboard Home
      </Link>

      {/* Link to the inventory page (/inventory) */}
      <Link href="/inventory" style={{ color: '#0070f3', textDecoration: 'none' }}>
        Inventory List
      </Link>
    </nav>
 </header>

 <main>{children}</main>
 </body>
 </html>
 );
}
// FILE: app/layout.tsx