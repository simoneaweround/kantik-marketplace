import './globals.css'

export const metadata = {
  title: 'Kantik Real Estate - Tu hogar ideal en Yucatán',
  description: 'Encuentra las mejores propiedades de lujo en Mérida y Yucatán. Venta y renta de casas, departamentos y villas.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
