import Link from "next/link";
import Nav from "../components/Nav";

const G = "linear-gradient(135deg, #FF5FA2, #C94BFF, #4D7CFF)";
const GDark = "linear-gradient(135deg, #1D2452, #2D1B6E)";

const GradText = ({ children }) => (
  <span style={{
    background: G,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  }}>{children}</span>
);

export default function Home() {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; padding: 40px 18px !important; gap: 40px !important; }
          .hero-h1 { font-size: 28px !important; letter-spacing: -0.5px !important; }
          .hero-sub { font-size: 15px !important; }
          .hero-btns { flex-direction: column !important; }
          .feature-cards { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .honest-col { grid-column: 1 / -1 !important; }
          .steps-grid { grid-template-columns: 1fr !important; }
          .pricing-cards { flex-direction: column !important; align-items: stretch !important; }
          .trust-top { flex-direction: column !important; gap: 12px !important; }
          .trust-bottom { flex-wrap: wrap !important; gap: 16px !important; }
          .section-pad { padding: 56px 18px !important; }
          .footer-inner { flex-direction: column !important; align-items: center !important; text-align: center !important; }
        }
      `}</style>
      <Nav />

      {/* HERO */}
      <section style={{ background: "#F7F5FF" }}>
        <div className="hero-grid" style={{
          maxWidth: "1200px", margin: "0 auto",
          display: "grid", gridTemplateColumns: "1.1fr 0.9fr",
          gap: "56px", padding: "80px 56px", alignItems: "center",
        }}>
          {/* Left */}
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "8px 16px", borderRadius: "50px",
              background: "rgba(201,75,255,0.06)", border: "1px solid rgba(201,75,255,0.2)",
              width: "fit-content",
            }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: G, flexShrink: 0, display: "inline-block" }} />
              <span style={{ fontSize: "13px", fontWeight: 600, color: "#4a4870" }}>Consumer clarity for UK homeowners</span>
            </div>

            <h1 className="hero-h1" style={{ fontSize: "58px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-1.5px", color: "#1D2452" }}>
              Before you pay a penny —{" "}
              <GradText>know what you're agreeing to.</GradText>
            </h1>

            <p className="hero-sub" style={{ fontSize: "17px", color: "#8884a8", lineHeight: 1.7, maxWidth: "520px" }}>
              Got a quote sitting on your phone? TradeSafe tells you what's missing, what's a red flag, and exactly what to ask before you hand over a pound.
            </p>

            <div className="hero-btns" style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href="/analyse" style={{
                display: "inline-flex", alignItems: "center", padding: "14px 28px",
                borderRadius: "50px", background: G, color: "white", fontWeight: 600,
                fontSize: "15px", textDecoration: "none",
                boxShadow: "0 6px 24px rgba(201,75,255,0.35)",
              }}>
                Try it free — no account needed
              </Link>
              <button style={{
                display: "inline-flex", alignItems: "center", padding: "14px 28px",
                borderRadius: "50px", background: "white", color: "#C94BFF",
                fontWeight: 600, fontSize: "15px",
                border: "2px solid rgba(201,75,255,0.3)", cursor: "pointer",
              }}>
                See the plumbing checklist
              </button>
            </div>

            <div className="feature-cards" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
              {[
                { title: "Clear analysis", desc: "Green, Amber, or Red. No jargon. Just clarity." },
                { title: "No naming or blaming", desc: "Questions only. Never accusations." },
                { title: "Built for real moments", desc: "When you're about to pay and something feels off." },
              ].map((f) => (
                <div key={f.title} style={{
                  background: "white", border: "1px solid rgba(201,75,255,0.15)",
                  borderRadius: "20px", padding: "18px",
                  display: "flex", flexDirection: "column", gap: "6px",
                }}>
                  <span style={{ fontWeight: 700, fontSize: "13px", color: "#1D2452" }}>{f.title}</span>
                  <span style={{ fontSize: "12px", color: "#8884a8", lineHeight: 1.5 }}>{f.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — sample result card */}
          <div style={{
            background: "rgba(255,255,255,0.9)", backdropFilter: "blur(12px)",
            border: "1px solid rgba(201,75,255,0.2)", borderRadius: "28px",
            padding: "20px", display: "flex", flexDirection: "column", gap: "12px",
            boxShadow: "0 20px 60px rgba(201,75,255,0.12)",
          }}>
            <div style={{ background: "linear-gradient(135deg, rgba(255,95,162,0.06), rgba(77,124,255,0.06))", borderRadius: "14px", padding: "14px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                <div>
                  <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", color: "#a8a4c8", marginBottom: "4px" }}>QUOTE SUBMITTED</div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#1D2452" }}>Plumber · Replace shower pump · £2,480</div>
                </div>
                <span style={{ fontSize: "11px", fontWeight: 700, padding: "4px 12px", borderRadius: "50px", background: GDark, color: "white" }}>Plumbing</span>
              </div>
            </div>

            <div style={{
              background: "linear-gradient(135deg, rgba(251,191,36,0.12), rgba(245,158,11,0.08))",
              border: "1px solid rgba(245,158,11,0.3)", borderRadius: "16px", padding: "18px",
              display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px",
            }}>
              <div>
                <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", color: "#d97706", marginBottom: "6px" }}>CLARITY RATING</div>
                <div style={{ fontSize: "44px", fontWeight: 700, color: "#d97706", lineHeight: 1 }}>Amber</div>
              </div>
              <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "rgba(245,158,11,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "26px" }}>⚠️</div>
            </div>

            <p style={{ fontSize: "12px", color: "#8884a8", lineHeight: 1.6, padding: "0 4px" }}>
              This quote has a few things worth clarifying before you agree. Nothing that should stop the job — but ask these questions first.
            </p>

            <div style={{ borderTop: "1px solid rgba(201,75,255,0.1)" }} />
            <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", color: "#a8a4c8" }}>WHAT TO SORT BEFORE YOU PAY</div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                { icon: "?", text: "Ask for labour and materials as separate line items", color: "#d97706", bg: "rgba(245,158,11,0.08)" },
                { icon: "?", text: "Confirm brand and grade of parts they plan to use", color: "#d97706", bg: "rgba(245,158,11,0.08)" },
                { icon: "!", text: "£900 deposit on £2,480 is 36% — reasonable max is 25%", color: "#ef4444", bg: "rgba(239,68,68,0.08)" },
                { icon: "?", text: "Get warranty terms in writing before you agree to anything", color: "#d97706", bg: "rgba(245,158,11,0.08)" },
              ].map((item, i) => (
                <div key={i} style={{ background: item.bg, borderRadius: "10px", padding: "10px 12px", display: "flex", alignItems: "flex-start", gap: "8px" }}>
                  <span style={{ fontSize: "11px", fontWeight: 700, color: item.color, flexShrink: 0, marginTop: "1px" }}>{item.icon}</span>
                  <span style={{ fontSize: "12px", color: "#4a4870", lineHeight: 1.5 }}>{item.text}</span>
                </div>
              ))}
            </div>

            <div style={{ background: "white", border: "1px solid rgba(201,75,255,0.15)", borderRadius: "14px", padding: "16px", textAlign: "center" }}>
              <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", color: "#a8a4c8", marginBottom: "4px" }}>YOUR FIRST ANALYSIS</div>
              <div style={{ fontSize: "32px", fontWeight: 700, color: "#1D2452", marginBottom: "12px" }}>Free</div>
              <Link href="/analyse" style={{
                display: "inline-flex", alignItems: "center", padding: "11px 24px",
                borderRadius: "50px", background: G, color: "white",
                fontWeight: 600, fontSize: "13px", textDecoration: "none",
              }}>
                Try it now — it's free
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section style={{ background: GDark, padding: "36px 56px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="trust-top" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: "24px", gap: "16px" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 18px", borderRadius: "50px", background: "rgba(255,95,162,0.15)", border: "1px solid rgba(255,95,162,0.3)" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#FF5FA2", display: "inline-block" }} />
              <span style={{ fontSize: "13px", fontWeight: 600, color: "#FF5FA2" }}>First analysis completely free</span>
            </span>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)" }}>No account. No card. See what you get before you pay anything.</p>
          </div>
          <div className="trust-bottom" style={{ display: "flex", alignItems: "center", gap: "32px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            {["No tradespeople named or rated", "Education only — not legal advice", "One payment after — no subscription"].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: G, display: "inline-block", flexShrink: 0 }} />
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)" }}>{item}</span>
              </div>
            ))}
            <span style={{ fontSize: "13px", color: "#C94BFF", fontWeight: 600, cursor: "pointer", marginLeft: "auto" }}>How this works — our full commitment →</span>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="section-pad" style={{ background: "white", padding: "72px 56px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "0" }}>
            {[
              { source: "Citizens Advice", number: "1 in 3", desc: "UK adults have experienced a problem with a tradesperson" },
              { source: "UK consumer data", number: "£1,800", desc: "Average cost of a disputed trades job in the UK" },
              { source: "ONS 2024", number: "27m", desc: "UK households hire a tradesperson every year" },
              { source: "TradeSafe", number: "£9", desc: "What it costs after your free first check" },
            ].map((stat, i) => (
              <div key={stat.number} style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "28px 24px", borderRight: "1px solid rgba(201,75,255,0.1)" }}>
                <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{stat.source.toUpperCase()}</span>
                <span style={{ fontSize: "38px", fontWeight: 700, color: "#1D2452", lineHeight: 1.1 }}>{stat.number}</span>
                <span style={{ fontSize: "13px", color: "#8884a8", lineHeight: 1.5 }}>{stat.desc}</span>
              </div>
            ))}
            <div className="honest-col" style={{
              background: "linear-gradient(135deg, rgba(255,95,162,0.05), rgba(77,124,255,0.05))",
              border: "1px solid rgba(201,75,255,0.15)", borderRadius: "20px",
              padding: "28px 24px", display: "flex", flexDirection: "column", gap: "10px",
            }}>
              <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>STRAIGHT UP</span>
              <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#1D2452", lineHeight: 1.3 }}>We're new. We'd rather earn your trust than fake it.</h3>
              <p style={{ fontSize: "12px", color: "#8884a8", lineHeight: 1.6 }}>No invented reviews. No paid endorsements. Just a tool that does what it says — and a free first use so you can see that for yourself.</p>
              <Link href="/analyse" style={{ display: "inline-flex", alignItems: "center", padding: "10px 20px", borderRadius: "50px", background: G, color: "white", fontWeight: 600, fontSize: "13px", textDecoration: "none", width: "fit-content" }}>Try it free</Link>
              <span style={{ fontSize: "12px", color: "#C94BFF", fontWeight: 500, cursor: "pointer" }}>Wondering who's behind this? Read our full commitment</span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-pad" style={{ background: "linear-gradient(180deg, #F7F5FF 0%, #EEF0FF 100%)", padding: "88px 56px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: "16px" }}>HOW IT WORKS</div>
            <h2 style={{ fontSize: "44px", fontWeight: 700, color: "#1D2452", marginBottom: "16px", letterSpacing: "-0.8px" }}>Two minutes. Complete clarity.</h2>
            <p style={{ fontSize: "17px", color: "#8884a8", maxWidth: "480px", margin: "0 auto" }}>No account. No signup. Just paste your quote details and get your report.</p>
          </div>
          <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {[
              { num: "01", icon: "🔧", title: "Choose your trade type", desc: "Plumbing, electrical, roofing, building, boiler and 48 more. Pick the one that matches your job." },
              { num: "02", icon: "📋", title: "Tell us about the quote", desc: "The job, the total, the deposit, any notes. A couple of minutes and you're done. No account needed." },
              { num: "03", icon: "✅", title: "Get your clarity report", desc: "Green means proceed. Amber means ask questions first. Red means stop. Plus the exact questions to ask." },
            ].map((step) => (
              <div key={step.num} style={{ background: "white", border: "1px solid rgba(201,75,255,0.15)", borderRadius: "24px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <span style={{ fontSize: "28px", fontWeight: 700, background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{step.num}</span>
                <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "linear-gradient(135deg, rgba(255,95,162,0.1), rgba(77,124,255,0.1))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>{step.icon}</div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1D2452" }}>{step.title}</h3>
                <p style={{ fontSize: "14px", color: "#8884a8", lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="section-pad" style={{ background: "white", padding: "88px 56px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: "16px" }}>PRICING</div>
          <h2 style={{ fontSize: "44px", fontWeight: 700, color: "#1D2452", marginBottom: "16px", letterSpacing: "-0.8px" }}>Simple. Honest. One payment.</h2>
          <p style={{ fontSize: "17px", color: "#8884a8", marginBottom: "48px" }}>No subscription. No account. No data harvested. Pay once, get clarity immediately.</p>
          <div className="pricing-cards" style={{ display: "flex", gap: "24px", maxWidth: "720px", margin: "0 auto" }}>
            <div style={{ flex: 1, background: "#F7F5FF", border: "1px solid rgba(201,75,255,0.15)", borderRadius: "24px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>FREE TIER</span>
              <div>
                <div style={{ fontSize: "52px", fontWeight: 700, color: "#1D2452", lineHeight: 1 }}>£0</div>
                <div style={{ fontSize: "13px", color: "#8884a8", marginTop: "4px" }}>First analysis, always free</div>
              </div>
              <div style={{ borderTop: "1px solid rgba(201,75,255,0.1)", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {["Green / Amber / Red rating", "Top 3 issues flagged", "Two questions to ask", "No account needed"].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontWeight: 700 }}>✓</span>
                    <span style={{ fontSize: "14px", color: "#4a4870" }}>{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/analyse" style={{ display: "inline-flex", justifyContent: "center", padding: "13px 24px", borderRadius: "50px", background: "white", color: "#C94BFF", fontWeight: 600, fontSize: "14px", border: "2px solid rgba(201,75,255,0.3)", textDecoration: "none", marginTop: "auto" }}>Start free</Link>
            </div>
            <div style={{ flex: 1, background: GDark, borderRadius: "24px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "16px", textAlign: "left" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", color: "rgba(255,255,255,0.5)" }}>FULL REPORT</span>
              <div>
                <div style={{ fontSize: "52px", fontWeight: 700, color: "white", lineHeight: 1 }}>£9</div>
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", marginTop: "4px" }}>One-time. No subscription.</div>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {["Everything in Free", "Full findings breakdown", "5 exact questions to ask", "Deposit percentage check", "Trade registration checks", "Report emailed to you"].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#FF5FA2", fontWeight: 700 }}>✓</span>
                    <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)" }}>{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/analyse" style={{ display: "inline-flex", justifyContent: "center", padding: "13px 24px", borderRadius: "50px", background: G, color: "white", fontWeight: 600, fontSize: "14px", textDecoration: "none", marginTop: "auto", boxShadow: "0 6px 24px rgba(201,75,255,0.4)" }}>Analyse my quote — £9</Link>
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section style={{ background: "linear-gradient(135deg, rgba(255,95,162,0.04), rgba(77,124,255,0.04))", padding: "48px 56px", textAlign: "center" }}>
        <p style={{ fontSize: "13px", color: "#a8a4c8", maxWidth: "680px", margin: "0 auto", lineHeight: 1.7 }}>
          TradeSafe provides educational analysis only. We are not a legal service, not a trading standards body, and we do not verify or accredit tradespeople. Our reports help you ask better questions — they are not a substitute for professional or legal advice. Always check trade registrations independently before proceeding with any work.
        </p>
      </section>

      {/* FOOTER */}
      <footer style={{ background: GDark, padding: "40px 56px" }}>
        <div className="footer-inner" style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "9px", background: G, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M10 2L3 5v5c0 4.4 3 8.5 7 9.5 4-1 7-5.1 7-9.5V5L10 2z" fill="white" fillOpacity="0.9"/></svg>
            </div>
            <span style={{ fontWeight: 700, fontSize: "18px", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>TradeSafe</span>
          </div>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>Consumer clarity for UK homeowners</p>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)" }}>© 2026 TradeSafe. Educational use only.</p>
        </div>
      </footer>
    </>
  );
}
