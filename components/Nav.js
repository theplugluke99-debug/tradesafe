"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 2L3 5v5c0 4.4 3 8.5 7 9.5 4-1 7-5.1 7-9.5V5L10 2z" fill="white" fillOpacity="0.9"/>
    <path d="M7.5 10l1.8 1.8L12.5 8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAnalyse = pathname === "/analyse";
  const isResults = pathname === "/results";

  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 100,
      height: "68px",
      background: "rgba(247, 245, 255, 0.85)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(201, 75, 255, 0.1)",
      display: "flex",
      alignItems: "center",
      padding: "0 40px",
    }}>
      <style>{`
        @media (max-width: 768px) {
          .nav-inner { padding: 0 18px !important; height: 56px !important; }
        }
      `}</style>
      <div className="nav-inner" style={{
        width: "100%",
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #FF5FA2, #C94BFF, #4D7CFF)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}>
            <ShieldIcon />
          </div>
          <span style={{
            fontWeight: 700,
            fontSize: "20px",
            background: "linear-gradient(135deg, #FF5FA2, #C94BFF, #4D7CFF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "-0.3px",
          }}>TradeSafe</span>
        </Link>

        {/* Right side */}
        <div>
          {isHome && (
            <Link href="/analyse" style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "50px",
              background: "linear-gradient(135deg, #FF5FA2, #C94BFF, #4D7CFF)",
              color: "white",
              fontWeight: 600,
              fontSize: "14px",
              textDecoration: "none",
              boxShadow: "0 4px 16px rgba(201, 75, 255, 0.3)",
            }}>
              Analyse a quote
            </Link>
          )}
          {isAnalyse && (
            <span style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "7px 16px",
              borderRadius: "50px",
              background: "rgba(201, 75, 255, 0.1)",
              color: "#C94BFF",
              fontWeight: 600,
              fontSize: "13px",
              border: "1px solid rgba(201, 75, 255, 0.2)",
            }}>
              First check free
            </span>
          )}
          {isResults && (
            <span style={{
              color: "#8884a8",
              fontWeight: 500,
              fontSize: "14px",
            }}>
              Report ready
            </span>
          )}
        </div>
      </div>
    </nav>
  );
}
