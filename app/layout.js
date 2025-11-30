import './globals.css'

export const metadata = {
  title: 'Metamorph Beauty | Zabiegi Estetyczne Premium',
  description: 'Kompleksowa organizacja zabiegów estetycznych i rekonstrukcyjnych. Transplantacja włosów, stomatologia estetyczna, chirurgia plastyczna.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  )
}
