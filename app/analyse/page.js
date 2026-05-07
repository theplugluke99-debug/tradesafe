"use client";
import { useState } from "react";
import Link from "next/link";
import Nav from "../../components/Nav";

const G = "linear-gradient(135deg, #FF5FA2, #C94BFF, #4D7CFF)";
const GDark = "linear-gradient(135deg, #1D2452, #2D1B6E)";

const categories = [
  { id: "plumbing", label: "Heating and plumbing", icon: "🔧" },
  { id: "electrical", label: "Electrical", icon: "⚡" },
  { id: "building", label: "Building and structure", icon: "🏗️" },
  { id: "interior", label: "Interior", icon: "🪟" },
  { id: "exterior", label: "Exterior", icon: "🏠" },
  { id: "specialist", label: "Specialist", icon: "🛠️" },
];

const tradesByCategory = {
  plumbing: [
    { id: "plumber", label: "Plumber", icon: "🔧" },
    { id: "boiler", label: "Boiler engineer", icon: "🔥" },
    { id: "heating", label: "Heating engineer", icon: "♨️" },
    { id: "bathroom", label: "Bathroom fitter", icon: "🛁" },
    { id: "drainage", label: "Drainage", icon: "🪣" },
  ],
  electrical: [
    { id: "electrician", label: "Electrician", icon: "⚡" },
    { id: "alarm", label: "Alarm systems", icon: "🔔" },
    { id: "solar", label: "Solar panels", icon: "☀️" },
    { id: "ev", label: "EV charger", icon: "🔌" },
    { id: "smart", label: "Smart home", icon: "📱" },
  ],
  building: [
    { id: "builder", label: "Builder", icon: "🏗️" },
    { id: "structural", label: "Structural engineer", icon: "🏢" },
    { id: "extension", label: "Extensions", icon: "📐" },
    { id: "damp", label: "Damp proofing", icon: "💧" },
    { id: "underpinning", label: "Underpinning", icon: "⚙️" },
  ],
  interior: [
    { id: "decorator", label: "Decorator", icon: "🖌️" },
    { id: "plasterer", label: "Plasterer", icon: "🪣" },
    { id: "flooring", label: "Flooring", icon: "🪵" },
    { id: "carpenter", label: "Carpenter", icon: "🔨" },
    { id: "kitchen", label: "Kitchen fitter", icon: "🍳" },
  ],
  exterior: [
    { id: "roofer", label: "Roofer", icon: "🏠" },
    { id: "landscaper", label: "Landscaper", icon: "🌿" },
    { id: "paving", label: "Paving", icon: "🧱" },
    { id: "render", label: "Rendering", icon: "🪚" },
    { id: "gutters", label: "Gutters", icon: "🌧️" },
  ],
  specialist: [
    { id: "asbestos", label: "Asbestos removal", icon: "⚠️" },
    { id: "pest", label: "Pest control", icon: "🐛" },
    { id: "locksmith", label: "Locksmith", icon: "🔑" },
    { id: "surveyor", label: "Surveyor", icon: "📏" },
    { id: "architect", label: "Architect", icon: "📐" },
  ],
};

const ProgressBar = ({ step }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
    <div style={{
      width: "36px", height: "36px", borderRadius: "50%",
      background: step >= 1 ? G : "#e8e6f0",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
    }}>
      <span style={{ color: "white", fontWeight: 700, fontSize: "14px" }}>1</span>
    </div>
    <div style={{ flex: 1, height: "3px", background: "linear-gradient(90deg, #C94BFF, #4D7CFF)", borderRadius: "2px" }} />
    <div style={{
      width: "36px", height: "36px", borderRadius: "50%",
      background: step >= 2 ? G : "#e8e6f0",
      display: "flex", alignItems: "center", justifyContent: "center",
      flexShrink: 0,
    }}>
      <span style={{ color: step >= 2 ? "white" : "#a8a4c8", fontWeight: 700, fontSize: "14px" }}>2</span>
    </div>
  </div>
);

const Card = ({ children, style = {} }) => (
  <div style={{
    background: "white", border: "1px solid rgba(201,75,255,0.15)",
    borderRadius: "22px", padding: "28px",
    ...style,
  }}>
    {children}
  </div>
);

const ToggleBtn = ({ label, selected, color = "purple", onClick }) => {
  const colors = {
    purple: { bg: "rgba(201,75,255,0.1)", border: "rgba(201,75,255,0.3)", text: "#C94BFF" },
    green: { bg: "rgba(34,197,94,0.1)", border: "rgba(34,197,94,0.3)", text: "#16a34a" },
    red: { bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.3)", text: "#dc2626" },
  };
  const c = selected ? colors[color] : {};
  return (
    <button onClick={onClick} style={{
      padding: "9px 20px", borderRadius: "50px", cursor: "pointer",
      fontWeight: 600, fontSize: "13px",
      background: selected ? c.bg : "#F7F5FF",
      border: `1px solid ${selected ? c.border : "rgba(201,75,255,0.12)"}`,
      color: selected ? c.text : "#8884a8",
      transition: "all 0.15s",
    }}>
      {label}
    </button>
  );
};

export default function AnalysePage() {
  const [selectedCategory, setSelectedCategory] = useState("plumbing");
  const [selectedTrade, setSelectedTrade] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [depositAmount, setDepositAmount] = useState("");
  const [materialsItemised, setMaterialsItemised] = useState(null);
  const [paymentTerms, setPaymentTerms] = useState(null);
  const [notes, setNotes] = useState("");
  const [email, setEmail] = useState("");
  const [optIn, setOptIn] = useState(false);
  const [selectedTier, setSelectedTier] = useState("free");

  const trades = tradesByCategory[selectedCategory] || [];

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .analyse-layout { flex-direction: column !important; }
          .analyse-form { max-width: 100% !important; }
          .analyse-sidebar { position: static !important; width: 100% !important; }
          .cat-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .trade-grid { grid-template-columns: repeat(4, 1fr) !important; }
          .quote-grid { grid-template-columns: 1fr !important; }
          .analyse-page-pad { padding: 32px 18px !important; }
        }
      `}</style>
      <Nav />
      <div className="analyse-page-pad" style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 40px" }}>
        <ProgressBar step={1} />

        <h1 style={{ fontSize: "34px", fontWeight: 700, color: "#1D2452", marginBottom: "8px", letterSpacing: "-0.5px" }}>Tell us about the quote.</h1>
        <p style={{ fontSize: "16px", color: "#8884a8", marginBottom: "40px" }}>No account needed. Takes about two minutes.</p>

        <div className="analyse-layout" style={{ display: "flex", gap: "32px", alignItems: "flex-start" }}>
          {/* Form column */}
          <div className="analyse-form" style={{ flex: 1, display: "flex", flexDirection: "column", gap: "20px", maxWidth: "680px" }}>

            {/* Card 1 — Trade selector */}
            <Card>
              <div style={{ fontWeight: 700, fontSize: "16px", color: "#1D2452", marginBottom: "4px" }}>What type of trade is this?</div>
              <div style={{ fontSize: "13px", color: "#8884a8", marginBottom: "20px" }}>Choose the category, then the specific trade.</div>

              <div className="cat-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginBottom: "20px" }}>
                {categories.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button key={cat.id} onClick={() => { setSelectedCategory(cat.id); setSelectedTrade(null); }} style={{
                      display: "flex", alignItems: "center", gap: "8px",
                      padding: "10px 14px", borderRadius: "12px", cursor: "pointer",
                      background: isSelected ? GDark : "#F7F5FF",
                      border: `1px solid ${isSelected ? "transparent" : "rgba(201,75,255,0.15)"}`,
                      color: isSelected ? "white" : "#4a4870",
                      fontWeight: 600, fontSize: "13px", textAlign: "left",
                      transition: "all 0.15s",
                    }}>
                      <span>{cat.icon}</span>
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="trade-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "8px", marginBottom: "16px" }}>
                {trades.map((trade) => {
                  const isSelected = selectedTrade === trade.id;
                  return (
                    <button key={trade.id} onClick={() => setSelectedTrade(trade.id)} style={{
                      display: "flex", flexDirection: "column", alignItems: "center", gap: "6px",
                      padding: "14px 8px", borderRadius: "14px", cursor: "pointer",
                      background: isSelected ? GDark : "#F7F5FF",
                      border: `1px solid ${isSelected ? "transparent" : "rgba(201,75,255,0.12)"}`,
                      color: isSelected ? "white" : "#4a4870",
                      fontWeight: 500, fontSize: "12px", textAlign: "center",
                      transition: "all 0.15s",
                    }}>
                      <div style={{
                        width: "36px", height: "36px", borderRadius: "10px",
                        background: isSelected ? "rgba(255,255,255,0.15)" : "linear-gradient(135deg, rgba(255,95,162,0.1), rgba(77,124,255,0.1))",
                        display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px",
                      }}>{trade.icon}</div>
                      <span>{trade.label}</span>
                    </button>
                  );
                })}
              </div>

              {selectedTrade && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: "linear-gradient(135deg, rgba(255,95,162,0.06), rgba(77,124,255,0.06))", borderRadius: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: G, display: "inline-block" }} />
                    <span style={{ fontWeight: 600, fontSize: "14px", color: "#1D2452" }}>{trades.find(t => t.id === selectedTrade)?.label}</span>
                  </div>
                  <button onClick={() => setSelectedTrade(null)} style={{ fontSize: "13px", color: "#C94BFF", fontWeight: 600, background: "none", border: "none", cursor: "pointer" }}>Change trade →</button>
                </div>
              )}
            </Card>

            {/* Card 2 — Job description */}
            <Card>
              <label style={{ fontWeight: 700, fontSize: "16px", color: "#1D2452", display: "block", marginBottom: "4px" }}>What work needs doing?</label>
              <div style={{ fontSize: "13px", color: "#8884a8", marginBottom: "16px" }}>Describe the job as you understand it. No need to be technical.</div>
              <textarea
                value={jobDesc}
                onChange={e => setJobDesc(e.target.value)}
                placeholder="e.g. Replace the shower pump in the main bathroom. It stopped working last week. The quote includes removing the old pump, fitting a new one and checking the pipework."
                style={{
                  width: "100%", minHeight: "120px", padding: "14px 16px",
                  borderRadius: "14px", border: "1.5px solid rgba(201,75,255,0.15)",
                  background: "#F7F5FF", fontSize: "14px", color: "#1D2452",
                  fontFamily: "inherit", resize: "vertical", outline: "none",
                  lineHeight: 1.6,
                }}
                onFocus={e => e.target.style.borderColor = "#C94BFF"}
                onBlur={e => e.target.style.borderColor = "rgba(201,75,255,0.15)"}
              />
            </Card>

            {/* Card 3 — Quote details */}
            <Card>
              <div style={{ fontWeight: 700, fontSize: "16px", color: "#1D2452", marginBottom: "20px" }}>Quote details</div>
              <div className="quote-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
                <div>
                  <label style={{ fontSize: "13px", fontWeight: 600, color: "#4a4870", display: "block", marginBottom: "8px" }}>Total quote amount</label>
                  <div style={{ display: "flex", alignItems: "center", border: "1.5px solid rgba(201,75,255,0.15)", borderRadius: "12px", background: "#F7F5FF", overflow: "hidden" }}>
                    <span style={{ padding: "12px 14px", fontWeight: 600, color: "#C94BFF", fontSize: "16px", borderRight: "1px solid rgba(201,75,255,0.12)" }}>£</span>
                    <input type="number" value={totalAmount} onChange={e => setTotalAmount(e.target.value)} placeholder="0.00"
                      style={{ flex: 1, padding: "12px 14px", background: "transparent", border: "none", outline: "none", fontSize: "15px", color: "#1D2452", fontFamily: "inherit" }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: "13px", fontWeight: 600, color: "#4a4870", display: "block", marginBottom: "4px" }}>Deposit amount</label>
                  <div style={{ fontSize: "11px", color: "#a8a4c8", marginBottom: "8px" }}>10–25% is normal</div>
                  <div style={{ display: "flex", alignItems: "center", border: "1.5px solid rgba(201,75,255,0.15)", borderRadius: "12px", background: "#F7F5FF", overflow: "hidden" }}>
                    <span style={{ padding: "12px 14px", fontWeight: 600, color: "#C94BFF", fontSize: "16px", borderRight: "1px solid rgba(201,75,255,0.12)" }}>£</span>
                    <input type="number" value={depositAmount} onChange={e => setDepositAmount(e.target.value)} placeholder="0.00"
                      style={{ flex: 1, padding: "12px 14px", background: "transparent", border: "none", outline: "none", fontSize: "15px", color: "#1D2452", fontFamily: "inherit" }} />
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#4a4870", marginBottom: "10px" }}>Are materials itemised separately in the quote?</div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <ToggleBtn label="Yes" selected={materialsItemised === "yes"} color="green" onClick={() => setMaterialsItemised("yes")} />
                  <ToggleBtn label="No" selected={materialsItemised === "no"} color="red" onClick={() => setMaterialsItemised("no")} />
                  <ToggleBtn label="No quote yet" selected={materialsItemised === "none"} color="purple" onClick={() => setMaterialsItemised("none")} />
                </div>
              </div>

              <div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#4a4870", marginBottom: "10px" }}>Are payment terms / stages defined?</div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <ToggleBtn label="Yes" selected={paymentTerms === "yes"} color="green" onClick={() => setPaymentTerms("yes")} />
                  <ToggleBtn label="No" selected={paymentTerms === "no"} color="red" onClick={() => setPaymentTerms("no")} />
                </div>
              </div>
            </Card>

            {/* Card 4 — Additional info */}
            <Card>
              <div style={{ fontWeight: 700, fontSize: "16px", color: "#1D2452", marginBottom: "20px" }}>Additional info</div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ fontSize: "13px", fontWeight: 600, color: "#4a4870", display: "block", marginBottom: "8px" }}>Anything else we should know? <span style={{ color: "#a8a4c8", fontWeight: 400 }}>(optional)</span></label>
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="e.g. They asked for cash payment. The quote was verbal. They mentioned the pump might need replacing too..."
                  style={{
                    width: "100%", minHeight: "90px", padding: "14px 16px",
                    borderRadius: "14px", border: "1.5px solid rgba(201,75,255,0.15)",
                    background: "#F7F5FF", fontSize: "14px", color: "#1D2452",
                    fontFamily: "inherit", resize: "vertical", outline: "none", lineHeight: 1.6,
                  }}
                  onFocus={e => e.target.style.borderColor = "#C94BFF"}
                  onBlur={e => e.target.style.borderColor = "rgba(201,75,255,0.15)"}
                />
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ fontSize: "13px", fontWeight: 600, color: "#4a4870", display: "block", marginBottom: "8px" }}>Your email — to receive your report</label>
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  style={{
                    width: "100%", padding: "13px 16px",
                    borderRadius: "12px", border: "1.5px solid rgba(201,75,255,0.15)",
                    background: "#F7F5FF", fontSize: "14px", color: "#1D2452",
                    fontFamily: "inherit", outline: "none",
                  }}
                  onFocus={e => e.target.style.borderColor = "#C94BFF"}
                  onBlur={e => e.target.style.borderColor = "rgba(201,75,255,0.15)"}
                />
              </div>

              <div style={{ background: "linear-gradient(135deg, rgba(201,75,255,0.05), rgba(77,124,255,0.05))", border: "1px solid rgba(201,75,255,0.15)", borderRadius: "14px", padding: "16px" }}>
                <div style={{ fontWeight: 600, fontSize: "13px", color: "#1D2452", marginBottom: "8px" }}>How we use your email</div>
                <p style={{ fontSize: "12px", color: "#8884a8", lineHeight: 1.6, marginBottom: "12px" }}>
                  We send your report here and nothing else unless you ask us to. Your quote details are not stored after your report is generated. No spam. We don't sell your data. Ever.
                </p>
                <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer" }}>
                  <input type="checkbox" checked={optIn} onChange={e => setOptIn(e.target.checked)} style={{ marginTop: "2px", accentColor: "#C94BFF", width: "16px", height: "16px" }} />
                  <span style={{ fontSize: "12px", color: "#8884a8", lineHeight: 1.5 }}>Let me know when new TradeSafe tools and features are ready. I can opt out any time.</span>
                </label>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="analyse-sidebar" style={{ width: "340px", flexShrink: 0, position: "sticky", top: "88px" }}>
            <div style={{ background: "white", border: "1px solid rgba(201,75,255,0.15)", borderRadius: "22px", padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>YOUR ANALYSIS</div>

              {/* Tier cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div
                  onClick={() => setSelectedTier("free")}
                  style={{
                    padding: "16px", borderRadius: "16px", cursor: "pointer",
                    background: selectedTier === "free" ? "linear-gradient(135deg, rgba(255,95,162,0.08), rgba(201,75,255,0.08))" : "#F7F5FF",
                    border: selectedTier === "free" ? "2px solid rgba(201,75,255,0.4)" : "1px solid rgba(201,75,255,0.12)",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                    <span style={{ fontWeight: 700, fontSize: "15px", color: "#1D2452" }}>Free</span>
                    <span style={{ fontWeight: 700, fontSize: "20px", color: "#1D2452" }}>£0</span>
                  </div>
                  <div style={{ fontSize: "12px", color: "#8884a8" }}>Rating + top 3 issues</div>
                </div>

                <div
                  onClick={() => setSelectedTier("paid")}
                  style={{
                    padding: "16px", borderRadius: "16px", cursor: "pointer",
                    background: selectedTier === "paid" ? "linear-gradient(135deg, rgba(255,95,162,0.08), rgba(201,75,255,0.08))" : "#F7F5FF",
                    border: selectedTier === "paid" ? "2px solid rgba(201,75,255,0.4)" : "1px solid rgba(201,75,255,0.12)",
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                    <span style={{ fontWeight: 700, fontSize: "15px", color: "#1D2452" }}>Full report</span>
                    <span style={{ fontWeight: 700, fontSize: "20px", color: "#1D2452" }}>£9</span>
                  </div>
                  <div style={{ fontSize: "12px", color: "#8884a8" }}>Complete clarity — one-time</div>
                </div>
              </div>

              <div style={{ borderTop: "1px solid rgba(201,75,255,0.1)" }} />

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  "Green / Amber / Red rating",
                  "Full findings breakdown",
                  "5 exact questions to ask",
                  "Deposit percentage check",
                  "Trade registration checks",
                  "Report emailed to you",
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "13px", background: G, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontWeight: 700 }}>✓</span>
                    <span style={{ fontSize: "13px", color: "#4a4870" }}>{item}</span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "1px solid rgba(201,75,255,0.1)" }} />

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <Link href="/results" style={{
                  display: "flex", justifyContent: "center", padding: "14px 24px",
                  borderRadius: "50px", background: G, color: "white",
                  fontWeight: 700, fontSize: "15px", textDecoration: "none",
                  boxShadow: "0 6px 20px rgba(201,75,255,0.35)",
                }}>
                  Get my free clarity report
                </Link>
                <Link href="/results" style={{
                  display: "flex", justifyContent: "center", padding: "13px 24px",
                  borderRadius: "50px", background: "white", color: "#C94BFF",
                  fontWeight: 600, fontSize: "14px", textDecoration: "none",
                  border: "2px solid rgba(201,75,255,0.3)",
                }}>
                  Analyse my quote — £9
                </Link>
              </div>

              <p style={{ fontSize: "11px", color: "#a8a4c8", textAlign: "center", lineHeight: 1.5 }}>
                Educational analysis only. Not legal advice.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  "No data stored after your report",
                  "Secure payment via Stripe",
                  "No account needed",
                ].map(item => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: G, display: "inline-block", flexShrink: 0 }} />
                    <span style={{ fontSize: "12px", color: "#8884a8" }}>{item}</span>
                  </div>
                ))}
              </div>

              <span style={{ fontSize: "12px", color: "#C94BFF", fontWeight: 600, cursor: "pointer", textAlign: "center" }}>How this works — our full commitment →</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
