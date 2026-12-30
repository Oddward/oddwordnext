import '../styles/global.css'
import { siteTitle, siteUrl } from '../lib/site'
import Navbar, { NavContactForm, NavNotesSidebar } from '../components/navbar'
import Footer from '../components/footer'
import GardenProvider from '../components/GardenProvider'

// App Router metadata replaces next/head in _app and Layout (site-wide defaults).
export const metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: siteTitle,
        template: `%s | ${siteTitle}`,
    },
    description: 'Oddward\'s digital garden to explore ideas around personal development, software development, design, art, and where those threads intersect.',
    icons: {
        icon: '/favicon.ico',
    },
    openGraph: {
        title: siteTitle,
    },
    twitter: {
        card: 'summary_large_image',
    },
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="flex flex-col">
                <GardenProvider>
                    <Navbar />
                    <NavContactForm />
                    <NavNotesSidebar />

                    <main className="pt-20">
                        {children}
                    </main>

                    <Footer />
                </GardenProvider>
            </body>
        </html>
    )
}
