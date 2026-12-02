import "./globals.css";

export const metadata = {
  title: "Wesley Reid | Platform Engineering",
  description: "Wesley Reid's resume: Kubernetes, Helm, Docker, CI/CD, observability, and cloud infrastructure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
