import "./globals.css";

export const metadata = {
  title: "AlphaSend Demo — Send a Test Email",
  description: "Demo form for the AlphaSend transactional email API",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 antialiased">{children}</body>
    </html>
  );
}
