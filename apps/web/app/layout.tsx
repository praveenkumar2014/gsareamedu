import './globals.css';
import Link from 'next/link';
import { currentUser } from '../lib/auth';
import { Logout } from '../components/logout';

const gsLogo = 'https://raw.githubusercontent.com/praveenkumar2014/guidesoft.skills/main/gslogo.png';
const gsLogoAlt = 'GuideSoft';

export const metadata = {
  title: 'GUIDESOFT Education & AI',
  description: 'Learning, skills and career development with GUIDESOFT.',
  applicationName: 'GUIDESOFT Education & AI',
  icons: {
    icon: [{ url: gsLogo, type: 'image/png' }],
    apple: [{ url: gsLogo }],
  },
  openGraph: {
    title: 'GUIDESOFT Education & AI',
    description: 'Learning, skills and career development with GUIDESOFT.',
    images: [{ url: gsLogo, alt: gsLogoAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GUIDESOFT Education & AI',
    description: 'Learning, skills and career development with GUIDESOFT.',
    images: [{ url: gsLogo, alt: gsLogoAlt }],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let user = null;
  try {
    user = await currentUser();
  } catch {}

  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3 focus:text-black"
        >
          Skip to content
        </a>
        {process.env.PREVIEW_MODE === 'true' && (
          <div
            role="status"
            className="bg-amber-100 px-5 py-3 text-center text-sm font-semibold text-amber-950"
          >
            Temporary preview only: data may be lost. Do not enter real personal information or passwords.
          </div>
        )}
        <header className="border-b border-slate-200 bg-white">
          <div className="container-site flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">
            <Link href="/" className="flex items-center gap-3 no-underline" aria-label="GUIDESOFT Education & AI home">
              <img src={gsLogo} alt={gsLogoAlt} width="40" height="40" className="h-10 w-10 object-contain" />
              <span>
                <span className="block text-lg font-black tracking-tight">
                  GUIDE<span className="text-teal">SOFT</span>
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">
                  Education &amp; AI
                </span>
              </span>
            </Link>
            <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-5 text-sm font-semibold">
              <Link href="/programs" className="hover:text-teal">Programs</Link>
              <Link href="/#product-areas" className="hover:text-teal">Explore</Link>
              <Link href="/#contact" className="hover:text-teal">Contact</Link>
              {user ? (
                <>
                  <Link href={user.role === 'ADMIN' ? '/admin' : '/portal'} className="hover:text-teal">
                    {user.role === 'ADMIN' ? 'Admin' : 'My learning'}
                  </Link>
                  <Logout />
                </>
              ) : (
                <Link href="/login" className="button">Sign in</Link>
              )}
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="mt-20 border-t border-slate-200">
          <div className="container-site flex flex-wrap justify-between gap-4 py-8 text-sm text-slate-600">
            <p>GUIDESOFT Education &amp; AI</p>
            <p>Learning built around your next step.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
