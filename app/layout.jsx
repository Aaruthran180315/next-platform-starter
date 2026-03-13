import '../styles/globals.css';
import { Header } from '../components/header';
import { Footer } from '../components/footer';

export const metadata = {
    title: {
        template: '%s | Pazhamudir Plus',
        default: 'Pazhamudir Plus - Fresh Fruits & More'
    },
    description: 'Pazhamudir Plus - Your trusted destination for the freshest fruits, vegetables, juices, and dry fruits. Quality produce, every day.'
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased">
                <Header />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
