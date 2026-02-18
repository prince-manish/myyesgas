import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yes GAS - Fueling Your Home",
  description: "Reliable, efficient, and safe gas services for homes and businesses across India. Domestic LPG, Auto LPG, Commercial Supply, and 24/7 Support.",
  keywords: "gas, LPG, fuel, domestic gas, auto LPG, commercial gas, Lucknow, Jaunpur",
  openGraph: {
    title: "Yes GAS - Fueling Your Home",
    description: "Your trusted gas service experts",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        
        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/919354012163"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition transform hover:scale-110 z-40"
          title="Chat on WhatsApp"
        >
          <svg
            className="w-8 h-8"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.946 1.347l-.355.203-.368-.067c-1.264-.23-2.469-.645-3.476-1.324l-.165-.105-.139.166C2.097 6.614 1.52 8.665 2.861 10.881c.302.529.922 1.39 2.27 1.694.779.186 1.6.201 2.402.07l.370-.063.345.203c1.912 1.142 4.604 1.466 6.931.788.92-.278 1.74-.923 2.122-1.687.166-.34.278-.71.278-1.088 0-.468-.123-.913-.358-1.302l-.168-.278.137-.24c.233-.407.433-.817.597-1.232.095-.24.174-.487.236-.738l.056-.245-.147-.036c-1.215-.28-2.35-.639-3.291-1.188l-.23-.145-.256.045c-.681.118-1.393.118-2.095 0l-.238-.04-.21.122c-.908.545-1.907.922-2.957 1.121l-.193.037z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
