import "./globals.css";

export const metadata = {
  title: "Chinedu Joseph Ogwu | Portfolio",
  description: "Portfolio of Chinedu Joseph Ogwu — Law graduate and Fullstack Web Developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
