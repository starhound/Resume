import "./globals.css";

export const metadata = {
  title: "Wesley Reid | Senior Backend & Full-Stack Engineer",
  description: "Wesley Reid's resume: C#/.NET, Java, TypeScript, multi-tenant document platforms, and Azure modernization.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
