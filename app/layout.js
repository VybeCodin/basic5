import "./globals.css";

export const metadata = {
  title: "Basic Next App",
  description: "A very basic Next.js app."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
