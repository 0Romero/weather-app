import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });
const poppins = Poppins({ 
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins'
});

export const metadata: Metadata = {
  title: 'Weather App - Previsão do Tempo em Tempo Real',
  description: 'Aplicação moderna de previsão do tempo em tempo real. Consulte o clima de qualquer cidade do mundo usando WeatherAPI.',
  keywords: ['clima', 'tempo', 'previsão', 'meteorologia', 'weather', 'temperatura', 'umidade'],
  authors: [{ name: 'Weather App' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  themeColor: '#3b82f6',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'Weather App - Previsão do Tempo',
    description: 'Consulte a previsão do tempo em tempo real',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body className={`${inter.className} antialiased`}>
        {children}
        <footer className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-6 mt-12 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl"></div>
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">

              <div className="text-center md:text-left">
                <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                  <span className="text-3xl">🌤️</span>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Weather App
                  </h3>
                </div>
                <p className="text-gray-400 text-xs md:text-sm max-w-md">
                  Previsão do tempo precisa e em tempo real
                </p>
              </div>
              <div className="text-center md:text-right">
                <p className="text-xs text-gray-300 mb-1 flex items-center gap-2 justify-center md:justify-end">
                  <span>⚡</span>
                  Next.js + TypeScript + Tailwind
                </p>
                <p className="text-xs text-gray-400 flex items-center gap-2 justify-center md:justify-end">
                  <span>📊</span>
                  Dados por{' '}
                  <a
                    href="https://www.weatherapi.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors underline decoration-dotted"
                  >
                    WeatherAPI
                  </a>
                </p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700 text-center">
              <p className="text-xs text-gray-500">
                © {new Date().getFullYear()} Weather App. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}