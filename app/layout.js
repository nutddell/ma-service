import "./globals.css";

export const metadata = {
  title: "MA Service Report | PlayBox Neo (Thailand)",
  description: "แบบฟอร์มบันทึกงานบริการซ่อมบำรุง (Maintenance Service Report)",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1c46d6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
