
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Little World ♡",
  description: "A beautiful little world made for two souls.",
  applicationName: "Our Little World",
  keywords: [
    "Our Little World",
    "Private Chat",
    "Personal Messaging"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
