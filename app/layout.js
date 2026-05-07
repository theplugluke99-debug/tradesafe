import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "TradeSafe — Consumer clarity for UK homeowners",
  description: "Analyse trades quotes using AI. Get a Green, Amber, or Red clarity rating before you pay a penny.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable}`}>
      <body style={{ fontFamily: "var(--font-poppins), sans-serif", background: "#F7F5FF", color: "#1D2452", minHeight: "100vh" }}>
        {children}
      </body>
    </html>
  );
}
