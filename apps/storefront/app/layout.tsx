import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
const heading = Cormorant_Garamond({ subsets: ['latin'], weight: ['400','500','600','700'], variable: '--font-heading' });
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body' });
export const metadata: Metadata = { title: 'Crescent Arts | Nature, preserved in art', description: 'Discover floral jewellery and accessories.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body className={`${heading.variable} ${body.variable}`}>{children}</body></html>;
}
