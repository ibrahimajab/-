export const metadata = {
  title: 'Mobile Repair Dashboard',
  description: 'Arabic / English repair dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar">
      <body>{children}</body>
    </html>
  );
}
