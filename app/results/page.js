import Link from "next/link";
import Nav from "../../components/Nav";

const G = "linear-gradient(135deg, #FF5FA2, #C94BFF, #4D7CFF)";
const GDark = "linear-gradient(135deg, #1D2452, #2D1B6E)";

const GradText = ({ children }) => (
  <span style={{ background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{children}</span>
);

const ProgressBar = () => (
  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
    <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: G, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M3 8l3.5 3.5L13 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
    <div style={{ flex: 1, height: "3px", background: G, borderRadius: "2px" }} />
    <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: G, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ color: "white", fontWeight: 700, fontSize: "14px" }}>2</span>
    </div>
  </div>
);

const Card = ({ children, style = {} }) => (
  <div style={{ background: "white", border: "1px solid rgba(201,75,255,0.15)", borderRadius: "22px", padding: "28px", ...style }}>
    {children}
  </div>
);

const questions = [
  "Can you provide a full breakdown of labour and materials as separate line items on the quote?",
  "What specific brand and specification of shower pump will you be fitting — can you confirm in writing?",
  "What warranty do you offer on parts and labour, and will you provide that in writing before work starts?",
  "The deposit of £900 is 36% of the total — can you explain what it specifically covers?",
  "Can you confirm whether VAT is included in this price and provide your insurance certificate before work begins?",
];

export default function ResultsPage() {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .results-layout { flex-direction: column !important; }
          .results-sidebar { position: static !important; width: 100% !important; }
          .results-page-pad { padding: 32px 18px !important; }
          .context-pills { flex-wrap: wrap !important; }
          .rating-inner { flex-direction: column !important; }
        }
      `}</style>
      <Nav />

      <div className="results-page-pad" style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 40px" }}>
        <ProgressBar />

        {/* Eyebrow */}
        <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: "16px" }}>YOUR CLARITY REPORT</div>

        {/* Context pills */}
        <div className="context-pills" style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "12px" }}>
          {["Plumber", "Replace shower pump and pipework", "Quote: £2,480", "Deposit: £900"].map(pill => (
            <span key={pill} style={{ fontSize: "13px", fontWeight: 600, color: "#4a4870", padding: "6px 14px", borderRadius: "50px", background: "white", border: "1px solid rgba(201,75,255,0.2)" }}>{pill}</span>
          ))}
        </div>

        <div style={{ fontSize: "12px", color: "#a8a4c8", marginBottom: "32px" }}>Report generated 7 May 2026 · Sent to your email</div>

        {/* Amber rating card */}
        <div style={{
          background: "linear-gradient(135deg, rgba(251,191,36,0.15), rgba(245,158,11,0.08), rgba(253,230,138,0.1))",
          border: "2px solid rgba(245,158,11,0.35)", borderRadius: "26px", padding: "32px",
          marginBottom: "32px",
        }}>
          <div className="rating-inner" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
            <div>
              <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", color: "#d97706", marginBottom: "12px" }}>CLARITY RATING</div>
              <div style={{ fontSize: "56px", fontWeight: 700, color: "#d97706", lineHeight: 1, marginBottom: "16px" }}>Amber</div>
              <p style={{ fontSize: "15px", color: "#92400e", lineHeight: 1.6, maxWidth: "480px" }}>
                This quote has some things worth sorting out before you agree. Nothing that should stop the job, but you need answers to a few questions first. Don't pay anything until you have them in writing.
              </p>
            </div>
            <div style={{ width: "80px", height: "80px", borderRadius: "20px", background: "rgba(245,158,11,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "42px", flexShrink: 0 }}>⚠️</div>
          </div>
        </div>

        {/* Main two-column layout */}
        <div className="results-layout" style={{ display: "flex", gap: "28px", alignItems: "flex-start" }}>
          {/* Main column */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* What looks good */}
            <Card>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(34,197,94,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>✅</div>
                <div style={{ fontWeight: 700, fontSize: "17px", color: "#1D2452" }}>What looks good</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  "The job description is clear and the scope of work is reasonable for a shower pump replacement.",
                  "The total of £2,480 is within a plausible range for this type of work in the UK.",
                  "The quote was provided in writing, which is a positive sign.",
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "rgba(34,197,94,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5L10 4" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <span style={{ fontSize: "14px", color: "#4a4870", lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* What's missing */}
            <Card>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(245,158,11,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>⚠️</div>
                <div style={{ fontWeight: 700, fontSize: "17px", color: "#1D2452" }}>What's missing or needs clarifying</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { label: "Materials not itemised", desc: "The quote doesn't list brand or grade of parts." },
                  { label: "Deposit is high", desc: "£900 on £2,480 is 36%. Reasonable max is 25%." },
                  { label: "No payment stages defined", desc: "When is the balance due?" },
                  { label: "No warranty period stated", desc: "Ask for at least 12 months in writing." },
                  { label: "VAT status unclear", desc: "Could affect the final price significantly." },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "rgba(245,158,11,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px", fontSize: "12px", fontWeight: 700, color: "#d97706" }}>!</div>
                    <div>
                      <span style={{ fontSize: "14px", fontWeight: 600, color: "#1D2452" }}>{item.label}</span>
                      <span style={{ fontSize: "14px", color: "#8884a8" }}> — {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Questions to ask */}
            <Card>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(201,75,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>💬</div>
                <div style={{ fontWeight: 700, fontSize: "17px", color: "#1D2452" }}>Five questions to ask before you agree</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {questions.map((q, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "14px", padding: "16px", background: "#F7F5FF", borderRadius: "14px" }}>
                    <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: G, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "white", fontWeight: 700, fontSize: "13px" }}>{i + 1}</div>
                    <div>
                      <p style={{ fontSize: "14px", color: "#4a4870", lineHeight: 1.6, marginBottom: "8px" }}>{q}</p>
                      <button style={{ fontSize: "12px", color: "#C94BFF", fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: 0 }}>Copy this question</button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Disclaimer card */}
            <div style={{ background: "linear-gradient(135deg, rgba(255,95,162,0.04), rgba(77,124,255,0.04))", border: "1px solid rgba(201,75,255,0.15)", borderRadius: "20px", padding: "24px", textAlign: "center" }}>
              <p style={{ fontSize: "13px", color: "#a8a4c8", lineHeight: 1.7 }}>
                This report is for educational purposes only. TradeSafe does not verify tradespeople, provide legal advice, or guarantee outcomes. Use this to ask better questions — always make your own final decision.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="results-sidebar" style={{ width: "320px", flexShrink: 0, position: "sticky", top: "88px", display: "flex", flexDirection: "column", gap: "16px" }}>

            {/* Deposit check */}
            <Card>
              <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: "14px" }}>DEPOSIT CHECK</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ fontSize: "22px", fontWeight: 700, color: "#d97706" }}>£900</span>
                <span style={{ fontSize: "16px", fontWeight: 700, color: "#d97706", padding: "4px 12px", background: "rgba(245,158,11,0.1)", borderRadius: "50px" }}>36%</span>
              </div>
              <div style={{ height: "8px", background: "rgba(201,75,255,0.08)", borderRadius: "50px", marginBottom: "10px", overflow: "hidden" }}>
                <div style={{ width: "36%", height: "100%", background: "linear-gradient(90deg, #f59e0b, #d97706)", borderRadius: "50px" }} />
              </div>
              <p style={{ fontSize: "12px", color: "#8884a8", lineHeight: 1.6 }}>This deposit is higher than the recommended maximum of 25%. Ask the tradesperson to justify what it covers before paying.</p>
            </Card>

            {/* Registration checks */}
            <Card>
              <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: "14px" }}>REGISTRATION CHECKS</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {[
                  { label: "Gas Safe registration", desc: "Mandatory for gas work. Check at gasregister.co.uk" },
                  { label: "Public liability insurance", desc: "Ask to see their certificate before work starts" },
                  { label: "Trade body membership", desc: "CIPHE or WaterSafe for plumbing work" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "rgba(201,75,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px", fontSize: "12px", fontWeight: 700, color: "#C94BFF" }}>?</div>
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: 600, color: "#1D2452" }}>{item.label}</div>
                      <div style={{ fontSize: "12px", color: "#8884a8", lineHeight: 1.5 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* CTA */}
            <div style={{ background: GDark, borderRadius: "22px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ fontWeight: 700, fontSize: "18px", color: "white" }}>Need another check?</div>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>Run a new analysis on any quote, any trade. Same clarity, same honesty.</p>
              <Link href="/analyse" style={{ display: "flex", justifyContent: "center", padding: "13px 24px", borderRadius: "50px", background: G, color: "white", fontWeight: 700, fontSize: "14px", textDecoration: "none" }}>Analyse another quote</Link>
              <button style={{ display: "flex", justifyContent: "center", padding: "12px 24px", borderRadius: "50px", background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)", fontWeight: 600, fontSize: "14px", border: "1px solid rgba(255,255,255,0.15)", cursor: "pointer" }}>Save this report as PDF</button>
            </div>

            {/* Share row */}
            <div style={{ display: "flex", gap: "10px" }}>
              <button style={{ flex: 1, padding: "12px", borderRadius: "14px", background: "white", border: "1px solid rgba(201,75,255,0.2)", color: "#4a4870", fontWeight: 600, fontSize: "13px", cursor: "pointer" }}>Share report</button>
              <button style={{ flex: 1, padding: "12px", borderRadius: "14px", background: "white", border: "1px solid rgba(201,75,255,0.2)", color: "#4a4870", fontWeight: 600, fontSize: "13px", cursor: "pointer" }}>Download PDF</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
