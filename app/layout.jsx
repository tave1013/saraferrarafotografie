import './globals.css';

export const metadata = {
  title: 'Sara Ferrara | Fotografia Food & Beverage',
  description:
    'Fotografa specializzata food & beverage. Trasformo la tua identità visiva in un racconto autentico che porta clienti.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
