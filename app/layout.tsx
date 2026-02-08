import "./globals.css";

export const metadata = {
  title: "Track Your Build",
  description:
    "Africa’s leading drone-enabled engineering and construction monitoring company",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
