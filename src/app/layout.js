import "./globals.css";

export const metadata = {
  title: "Wesley Reid | Applied AI Software Engineer",
  description: "Wesley Reid's resume: AWS Bedrock, Spring AI, RAG, MCP, Python, and Amazon OpenSearch engineering.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
