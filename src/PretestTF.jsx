import { useState } from "react";

const questions = [
  { id: 1,  theme: "Clarity",          text: "All questions in the survey are easy for respondents to understand.", truePrompt: "Which section or module confirms this works well?", falsePrompt: "Which question number has the clarity issue? What specifically confused respondents?" },
  { id: 2,  theme: "Clarity",          text: "Some questions ask about more than one thing at the same time.", truePrompt: "Which question numbers are double-barreled? What two things are being asked?", falsePrompt: "Which section confirms all questions are focused on a single thing?" },
  { id: 3,  theme: "Response Options", text: "The response options provided cover all likely answers.", truePrompt: "Which module had the most complete response options?", falsePrompt: "Which question is missing likely answers? What response option is absent?" },
  { id: 4,  theme: "Response Options", text: "Some response options overlap or mean the same thing.", truePrompt: "Which question has the overlapping options? What should be merged or removed?", falsePrompt: "Which section had the clearest, most distinct response options?" },
  { id: 5,  theme: "Enumerator",       text: "Instructions to enumerators are clear before each section.", truePrompt: "Which section had the most helpful enumerator instructions?", falsePrompt: "Which section's instructions were unclear or missing? What was confusing?" },
  { id: 6,  theme: "Flow",             text: "The flow from one module to another feels logical.", truePrompt: "Which transition between modules felt the most natural?", falsePrompt: "Which module transition felt off? What would make it flow better?" },
  { id: 7,  theme: "Flow",             text: "Skip patterns are easy to follow without making errors.", truePrompt: "Which skip pattern worked particularly well?", falsePrompt: "Which skip pattern caused confusion? Describe the error or near-error." },
  { id: 8,  theme: "Relevance",        text: "Some questions could be removed without losing important data.", truePrompt: "Which question numbers feel redundant? What information do they duplicate?", falsePrompt: "Which module felt the most essential with no obvious redundancy?" },
  { id: 9,  theme: "Sensitivity",      text: "Some questions are likely to make respondents uncomfortable.", truePrompt: "Which question number caused discomfort? How did the respondent react?", falsePrompt: "Which sensitive-looking section was handled well by respondents?" },
  { id: 10, theme: "Recall",           text: "The recall periods used (e.g., last 7 days, last 12 months) are realistic.", truePrompt: "Which recall period worked best for respondents?", falsePrompt: "Which recall period was too long or too short? What did respondents struggle with?" },
  { id: 11, theme: "Clarity",          text: "Numeric entry questions clearly state the expected unit and timeframe.", truePrompt: "Which numeric question had the clearest unit and timeframe?", falsePrompt: "Which numeric question was ambiguous? What unit or timeframe was unclear?" },
  { id: 12, theme: "Consistency",      text: "Scale questions use consistent wording and format throughout.", truePrompt: "Which scale section felt the most consistent and easy to administer?", falsePrompt: "Which scale questions were inconsistent? Describe the difference." },
  { id: 13, theme: "Clarity",          text: "Key terms like employment, income, and support are defined in the questionnaire.", truePrompt: "Which definition was most helpful to respondents?", falsePrompt: "Which term was undefined and caused confusion? What did respondents assume it meant?" },
  { id: 14, theme: "Bias",             text: "Some questions are worded in a way that pushes respondents toward a specific answer.", truePrompt: "Which question number is leading? How does the wording push a particular answer?", falsePrompt: "Which section felt the most neutral and unbiased in its wording?" },
  { id: 15, theme: "Clarity",          text: "The examples used in questions are helpful and not misleading.", truePrompt: "Which example was particularly effective for respondents?", falsePrompt: "Which example confused or misled respondents? What was the effect?" },
  { id: 16, theme: "Relevance",        text: "Each question directly matches the indicator it is meant to measure.", truePrompt: "Which module had the strongest alignment between questions and indicators?", falsePrompt: "Which question seems to miss its intended indicator? What is the mismatch?" },
  { id: 17, theme: "Validation",       text: "It is possible to cross-check answers between related questions.", truePrompt: "Which pair or group of questions can be effectively cross-checked?", falsePrompt: "Which question is isolated with no way to verify consistency? Why is that a risk?" },
  { id: 18, theme: "Enumerator",       text: "Some questions could easily be misunderstood by enumerators.", truePrompt: "Which question caused enumerator confusion? What was misunderstood?", falsePrompt: "Which section was most enumerator-friendly and easy to administer?" },
  { id: 19, theme: "Administration",   text: "The interview can be completed within a reasonable amount of time.", truePrompt: "Approximately how long did the interview take? Which section moved fastest?", falsePrompt: "Approximately how long did it take? Which section took the most time and why?" },
  { id: 20, theme: "Flow",             text: "Transition statements between sections prepare respondents adequately.", truePrompt: "Which transition statement worked best to orient respondents?", falsePrompt: "Which transition was abrupt or confusing? What should be added or changed?" },
  { id: 21, theme: "Enumerator",       text: "Probing instructions are provided where clarification may be needed.", truePrompt: "Which probing instruction was most useful during the interview?", falsePrompt: "Which question needed a probe but had none? What clarification was missing?" },
  { id: 22, theme: "Clarity",          text: "Open-ended questions are necessary and easy for enumerators to record accurately.", truePrompt: "Which open-ended question generated the most useful responses?", falsePrompt: "Which open-ended question was hard to record? Should it be converted to closed?" },
  { id: 23, theme: "Flow",             text: "Routing conditions are simple enough for enumerators to apply correctly.", truePrompt: "Which routing condition was the clearest and easiest to apply?", falsePrompt: "Which routing condition caused an error or near-error? Describe what happened." },
  { id: 24, theme: "Coverage",         text: "All key respondent groups are captured by the questionnaire.", truePrompt: "Which respondent group was most clearly captured by the questions?", falsePrompt: "Which respondent group seems excluded or underrepresented? What is missing?" },
  { id: 25, theme: "Culture",          text: "The questions are culturally appropriate for the communities being surveyed.", truePrompt: "Which section felt most appropriate for the local context?", falsePrompt: "Which question felt culturally off or inappropriate? How did respondents react?" },
  { id: 26, theme: "Flow",             text: "Consent and identification questions appear at the right point in the questionnaire.", truePrompt: "How did respondents respond to the consent section positioning?", falsePrompt: "Where should the consent or ID questions be moved? Why does the current position not work?" },
  { id: 27, theme: "Flow",             text: "Employment and income questions follow a logical order.", truePrompt: "Which part of the employment or income section flowed best?", falsePrompt: "Which employment or income questions felt out of order? What sequence would work better?" },
  { id: 28, theme: "Clarity",          text: "Agency and perception questions are worded in a way respondents can understand.", truePrompt: "Which agency question resonated most clearly with respondents?", falsePrompt: "Which agency or perception question confused respondents? What was the sticking point?" },
  { id: 29, theme: "Revision",         text: "At least three questions in the questionnaire need significant revision.", truePrompt: "List the question numbers that need the most work. What is wrong with each?", falsePrompt: "Which questions came closest to needing revision but held up during the pretest?" },
  { id: 30, theme: "Interpretation",   text: "Some terms in the questionnaire could mean different things to different respondents.", truePrompt: "Which term had the most varied interpretations? What did different respondents think it meant?", falsePrompt: "Which potentially ambiguous term was understood consistently by all respondents?" },
  { id: 31, theme: "Culture",          text: "Local examples would help respondents better understand some questions.", truePrompt: "Which question would benefit from a local example? What example would you suggest?", falsePrompt: "Which question already uses or implies a local reference that worked well?" },
  { id: 32, theme: "Context",          text: "Some questions require additional context before respondents can answer meaningfully.", truePrompt: "Which question left respondents without enough background? What context is missing?", falsePrompt: "Which complex question was well set up with sufficient context before it was asked?" },
  { id: 33, theme: "Culture",          text: "Respondents are familiar with the program names mentioned in the questionnaire.", truePrompt: "Which program name was most readily recognized by respondents?", falsePrompt: "Which program name drew blank looks or confusion? What explanation was needed?" },
  { id: 34, theme: "Clarity",          text: "Questions are worded conversationally and suitable for face-to-face interviews.", truePrompt: "Which section sounded most natural when read aloud?", falsePrompt: "Which question sounded written rather than spoken? How did respondents react?" },
  { id: 35, theme: "Bias",             text: "Respondents are likely to guess answers rather than admit they do not know.", truePrompt: "Which question triggered guessing behavior? How could you tell?", falsePrompt: "Which section made it easiest for respondents to say they did not know?" },
  { id: 36, theme: "Response Options", text: "Response options include a way for respondents to express uncertainty or lack of knowledge.", truePrompt: "Which question's don't know or refuse option was most used by respondents?", falsePrompt: "Which question forces a definitive answer when uncertainty should be allowed?" },
  { id: 37, theme: "Response Options", text: "'Other, specify' options are used in the right places across the questionnaire.", truePrompt: "Which other specify option captured the most useful additional information?", falsePrompt: "Where is other specify missing but needed, or present but unnecessary?" },
  { id: 38, theme: "Recall",           text: "Respondents can realistically recall the numeric information being asked.", truePrompt: "Which numeric question was answered most confidently and accurately?", falsePrompt: "Which numeric question caused the most hesitation or guessing? Why?" },
  { id: 39, theme: "Recall",           text: "Respondents are likely to round or approximate answers to numeric questions.", truePrompt: "Which numeric question produced the most obvious rounding? What values came up repeatedly?", falsePrompt: "Which numeric question produced precise, confident answers from respondents?" },
  { id: 40, theme: "Enumerator",       text: "Interviewer instructions are clearly visible and easy to find during data collection.", truePrompt: "Which section had the most well-placed enumerator instructions?", falsePrompt: "Which instruction was hard to spot during the interview? Where should it be moved?" },
  { id: 41, theme: "Enumerator",       text: "Probes are specified for questions where respondents may need additional clarification.", truePrompt: "Which probe helped most in getting a complete answer from respondents?", falsePrompt: "Which question needed a probe during the interview but had none available?" },
  { id: 42, theme: "Enumerator",       text: "Enumerators could easily misapply routing or skip conditions.", truePrompt: "Which routing condition is most at risk of being applied wrongly? Why?", falsePrompt: "Which complex routing condition was clear enough that errors were unlikely?" },
  { id: 43, theme: "Consistency",      text: "Key concepts are labeled consistently across all modules of the questionnaire.", truePrompt: "Which concept was most consistently named across all sections?", falsePrompt: "Which concept appears under different names in different modules? What are the variations?" },
  { id: 44, theme: "Administration",   text: "Variable names and codes are helpful for navigating the questionnaire in CAPI.", truePrompt: "Which variable code was most helpful during navigation?", falsePrompt: "Which code or variable name caused confusion? What would work better?" },
  { id: 45, theme: "Consistency",      text: "Similar questions use the same wording and response format throughout.", truePrompt: "Which pair of similar questions had the best format consistency?", falsePrompt: "Which similar questions looked or felt different from each other? Describe the mismatch." },
  { id: 46, theme: "Flow",             text: "Related questions are grouped together in the same section.", truePrompt: "Which grouping of related questions worked best for the interview flow?", falsePrompt: "Which related questions are scattered across different sections? Where should they be moved?" },
  { id: 47, theme: "Flow",             text: "Follow-up questions are clearly linked to the questions that trigger them.", truePrompt: "Which follow-up question was the most naturally linked to its parent?", falsePrompt: "Which follow-up trigger was easy to miss? What happened as a result?" },
  { id: 48, theme: "Flow",             text: "Module introductions accurately reflect the content of that section.", truePrompt: "Which module introduction was the most accurate and helpful?", falsePrompt: "Which module introduction was misleading or incomplete? What should it say instead?" },
  { id: 49, theme: "Flow",             text: "The closing questions bring the interview to a natural and comfortable end.", truePrompt: "How did respondents react to the way the interview closed?", falsePrompt: "What felt abrupt about the closing? What would make it end more naturally?" },
  { id: 50, theme: "Clarity",          text: "Some questions feel too long or complicated for respondents to follow.", truePrompt: "Which question is too long? How would you simplify it?", falsePrompt: "Which question looked long but respondents handled it well? Why did it work?" },
];

const TC = {
  "Clarity":         "#0044FF",
  "Response Options":"#9900CC",
  "Enumerator":      "#007A6E",
  "Flow":            "#007700",
  "Relevance":       "#CC5500",
  "Recall":          "#998800",
  "Consistency":     "#0033AA",
  "Bias":            "#CC0022",
  "Validation":      "#005533",
  "Administration":  "#884400",
  "Coverage":        "#005588",
  "Culture":         "#770099",
  "Sensitivity":     "#BB0000",
  "Interpretation":  "#5500BB",
  "Context":         "#006644",
  "Revision":        "#AA4400",
};

const SEVERITY = [
  { val:"minor",    label:"MINOR",    color:"#997700", bg:"#FFFACC", ring:"#DDCC00" },
  { val:"moderate", label:"MODERATE", color:"#BB4400", bg:"#FFF0CC", ring:"#EE7700" },
  { val:"critical", label:"CRITICAL", color:"#CC0000", bg:"#FFDDDD", ring:"#FF2222" },
];

const ROLL_TICKS = 22;
const ROLL_DURATION = 1800;
const themes = [...new Set(questions.map(q => q.theme))];
const total = questions.length;

export default function PretestTF() {
  const [input,  setValue]   = useState("");
  const [result, setResult]  = useState(null);
  const [notFound, setNF]    = useState(false);
  const [history, setHistory]= useState([]);
  const [rolling, setRolling]= useState(false);
  const [rollQ,  setRollQ]   = useState(null);
  const [filter, setFilter]  = useState(null);
  const [view,   setView]    = useState("home");
  const [saved,  setSaved]   = useState({});
  const [draft,  setDraft]   = useState({});

  const addHistory = q => setHistory(p => [q, ...p.filter(h => h.id !== q.id)].slice(0, 6));

  const open = q => {
    setResult(q); setValue(String(q.id)); setNF(false); setView("home"); addHistory(q);
    const ex = saved[q.id];
    setDraft(ex ? { answer: ex.answer, note: ex.note, sev: ex.sev } : {});
  };

  const lookup = val => {
    const n = parseInt(val.trim(), 10);
    const f = !isNaN(n) ? questions.find(q => q.id === n) : null;
    if (f) open(f); else { setResult(null); setNF(true); }
  };

  const roll = pool => {
    if (rolling) return;
    const src = pool || (filter ? questions.filter(q => q.theme === filter) : questions);
    const target = src[Math.floor(Math.random() * src.length)];
    setRolling(true); setResult(null); setNF(false);
    for (let i = 0; i < ROLL_TICKS; i++) {
      const delay = Math.floor(ROLL_DURATION * (1 - Math.pow(1 - (i + 1) / ROLL_TICKS, 2.5)));
      setTimeout(() => {
        setRollQ(questions[Math.floor(Math.random() * questions.length)]);
        if (i === ROLL_TICKS - 1) setTimeout(() => { setRolling(false); setRollQ(null); open(target); }, 140);
      }, delay);
    }
  };

  const toggleAnswer = val => setDraft(d => ({ ...d, answer: d.answer === val ? undefined : val, sev: val === "TRUE" ? null : d.sev }));
  const toggleSev    = val => setDraft(d => ({ ...d, sev: d.sev === val ? null : val }));

  const canSubmit = draft.answer && draft.note?.trim().length > 2 && (draft.answer === "TRUE" || draft.sev);

  const submit = () => {
    if (!canSubmit || !result) return;
    setSaved(p => ({ ...p, [result.id]: { ...draft, done: true } }));
    setDraft({});
    const next = questions.find(q => q.id > result.id && !saved[q.id]?.done);
    if (next) open(next); else setResult(null);
  };

  const answered = Object.values(saved).filter(r => r.done).length;
  const issues   = Object.entries(saved).filter(([, r]) => r.done && r.answer === "FALSE");
  const color    = result ? (TC[result.theme] || "#0044FF") : "#0044FF";

  const BTN = {
    base: { border: "none", borderRadius: 12, cursor: "pointer", fontFamily: "monospace", fontWeight: 900, letterSpacing: "0.08em", transition: "all 0.13s" },
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F4F6FF", fontFamily: "'Georgia', serif", color: "#111" }}>
      <style>{`
        @keyframes sweep   { 0%{transform:translateX(-130%)} 100%{transform:translateX(230%)} }
        @keyframes riseIn  { 0%{opacity:0;transform:translateY(28px) scale(0.96)} 100%{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes fadeUp  { 0%{opacity:0;transform:translateY(12px)} 100%{opacity:1;transform:translateY(0)} }
        @keyframes popIn   { 0%{transform:scale(0.86)} 60%{transform:scale(1.04)} 100%{transform:scale(1)} }
        .tf:hover { transform: translateY(-4px) !important; box-shadow: 0 12px 36px rgba(0,0,0,0.22) !important; }
        .pill:hover { filter: brightness(1.12); transform: translateY(-1px); }
        .row-btn:hover { opacity: 0.8; }
        .tile:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,0.13) !important; }
      `}</style>

      {/* ── HEADER ── */}
      <div style={{ background: "#111133", padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, boxShadow: "0 4px 18px rgba(0,0,0,0.4)" }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: 3, color: "#6666AA", textTransform: "uppercase", marginBottom: 2, fontFamily: "monospace" }}>A2F Survey · Enumerator Pretest</div>
          <div style={{ fontSize: 18, fontWeight: 400, color: "#FFFFFF" }}>True / False · Observation Bank</div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
          {[
            { label: "TOTAL",   value: total,         bg: "#0055FF" },
            { label: "ANSWERED",value: answered,      bg: "#008800" },
            { label: "ISSUES",  value: issues.length, bg: "#CC0000" },
          ].map(({ label, value, bg }) => (
            <div key={label} style={{ background: bg, borderRadius: 10, padding: "8px 18px", textAlign: "center", minWidth: 60 }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#FFF", lineHeight: 1 }}>{value}</div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.75)", letterSpacing: 2, marginTop: 2, fontFamily: "monospace" }}>{label}</div>
            </div>
          ))}
          <button className="row-btn" onClick={() => setView(v => v === "log" ? "home" : "log")}
            style={{ ...BTN.base, background: view === "log" ? "#4455DD" : "#333366", color: "#FFF", padding: "10px 18px", fontSize: 11 }}>
            {view === "log" ? "← BACK" : "ISSUE LOG"}
          </button>
          {answered > 0 && (
            <button className="row-btn" onClick={() => { if (window.confirm(`Clear all ${answered} response${answered > 1 ? "s" : ""}? Cannot be undone.`)) { setSaved({}); setDraft({}); setResult(null); setView("home"); } }}
              style={{ ...BTN.base, background: "#AA0000", color: "#FFF", padding: "10px 18px", fontSize: 11 }}>
              CLEAR ALL
            </button>
          )}
        </div>
      </div>

      {/* ── ISSUE LOG ── */}
      {view === "log" && (
        <div style={{ padding: "28px 28px", maxWidth: 900 }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#777", marginBottom: 22, fontFamily: "monospace" }}>ISSUE LOG — {issues.length} FLAGGED</div>
          {issues.length === 0 && <div style={{ fontFamily: "monospace", fontSize: 14, color: "#AAA", padding: "24px 0" }}>No issues yet. Mark any question FALSE to log it here.</div>}
          {["critical", "moderate", "minor"].map(sevVal => {
            const sev = SEVERITY.find(s => s.val === sevVal);
            const group = issues.filter(([, r]) => r.sev === sevVal);
            if (!group.length) return null;
            return (
              <div key={sevVal} style={{ marginBottom: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span style={{ fontFamily: "monospace", fontSize: 12, letterSpacing: 2, fontWeight: 900, color: sev.color, background: sev.bg, border: `2px solid ${sev.ring}`, borderRadius: 6, padding: "4px 14px" }}>{sev.label}</span>
                  <span style={{ fontFamily: "monospace", fontSize: 11, color: "#888" }}>{group.length} issue{group.length > 1 ? "s" : ""}</span>
                </div>
                {group.map(([id, r], i) => {
                  const q = questions.find(q => q.id === parseInt(id));
                  const c = TC[q.theme] || "#0044FF";
                  return (
                    <div key={id} onClick={() => { open(q); setView("home"); }} style={{ background: "#FFF", border: `2px solid ${sev.ring}`, borderLeft: `6px solid ${sev.color}`, borderRadius: 12, padding: "18px 22px", marginBottom: 10, cursor: "pointer", animation: `fadeUp 0.28s ${i * 0.04}s both`, boxShadow: "0 2px 10px rgba(0,0,0,0.07)" }}>
                      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8, flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "monospace", fontSize: 16, fontWeight: 900, color: sev.color }}>Q{id}</span>
                        <span style={{ background: c + "18", color: c, border: `2px solid ${c}`, borderRadius: 20, padding: "3px 12px", fontSize: 10, fontFamily: "monospace", fontWeight: 900 }}>{q.theme.toUpperCase()}</span>
                        <span style={{ fontSize: 14, color: "#444", fontStyle: "italic" }}>{q.text}</span>
                      </div>
                      <div style={{ fontFamily: "monospace", fontSize: 13, color: "#555", background: "#F8F8F8", borderRadius: 6, padding: "10px 14px", lineHeight: 1.55 }}>"{r.note}"</div>
                    </div>
                  );
                })}
              </div>
            );
          })}
          {Object.entries(saved).filter(([, r]) => r.done && r.answer === "TRUE").length > 0 && (
            <div style={{ marginTop: 32 }}>
              <div style={{ fontSize: 11, letterSpacing: 3, color: "#008800", marginBottom: 14, fontFamily: "monospace" }}>
                CONFIRMED WORKING — {Object.entries(saved).filter(([, r]) => r.done && r.answer === "TRUE").length} ITEMS
              </div>
              {Object.entries(saved).filter(([, r]) => r.done && r.answer === "TRUE").map(([id, r], i) => {
                const q = questions.find(q => q.id === parseInt(id));
                const c = TC[q.theme] || "#0044FF";
                return (
                  <div key={id} onClick={() => { open(q); setView("home"); }} style={{ background: "#F0FFF4", border: "2px solid #00CC44", borderLeft: "6px solid #008800", borderRadius: 12, padding: "14px 18px", marginBottom: 8, cursor: "pointer", animation: `fadeUp 0.25s ${i * 0.03}s both` }}>
                    <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 5 }}>
                      <span style={{ fontFamily: "monospace", fontSize: 16, fontWeight: 900, color: "#008800" }}>Q{id}</span>
                      <span style={{ background: c + "18", color: c, border: `2px solid ${c}`, borderRadius: 20, padding: "3px 12px", fontSize: 10, fontFamily: "monospace", fontWeight: 900 }}>{q.theme.toUpperCase()}</span>
                      <span style={{ fontSize: 14, color: "#444", fontStyle: "italic" }}>{q.text}</span>
                    </div>
                    <div style={{ fontFamily: "monospace", fontSize: 13, color: "#336644", paddingLeft: 2 }}>"{r.note}"</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── MAIN VIEW ── */}
      {view === "home" && (
        <div style={{ padding: "20px 28px", maxWidth: 900 }}>

          {/* Search row */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
            <input value={input} onChange={e => setValue(e.target.value)} onKeyDown={e => e.key === "Enter" && lookup(input)}
              placeholder="Enter question number  e.g. 14"
              style={{ flex: 1, minWidth: 180, background: "#FFF", border: "3px solid #AABBEE", borderRadius: 10, padding: "11px 16px", fontSize: 17, fontFamily: "monospace", color: "#111", outline: "none", boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }} />
            <button className="row-btn" onClick={() => lookup(input)}
              style={{ ...BTN.base, background: "#0044FF", color: "#FFF", padding: "11px 22px", fontSize: 13, boxShadow: "0 4px 14px rgba(0,68,255,0.45)" }}>
              LOOK UP
            </button>
            <button className="row-btn" onClick={() => roll()} disabled={rolling}
              style={{ ...BTN.base, background: rolling ? "#7733BB" : "#9900CC", color: "#FFF", padding: "11px 22px", fontSize: 13, opacity: rolling ? 0.75 : 1, boxShadow: "0 4px 14px rgba(153,0,204,0.4)" }}>
              {rolling ? "ROLLING..." : "⚄ RANDOM"}
            </button>
          </div>

          {/* Theme pills */}
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 22 }}>
            <button className="pill" onClick={() => setFilter(null)}
              style={{ ...BTN.base, background: !filter ? "#111133" : "#FFF", border: `2px solid ${!filter ? "#111133" : "#CCCCDD"}`, borderRadius: 20, color: !filter ? "#FFF" : "#777", padding: "5px 16px", fontSize: 10 }}>
              ALL
            </button>
            {themes.map(t => {
              const c = TC[t] || "#0044FF";
              const active = filter === t;
              return (
                <button key={t} className="pill" onClick={() => { setFilter(active ? null : t); if (!active) setResult(null); }}
                  style={{ ...BTN.base, background: active ? c : "#FFF", border: `2px solid ${c}`, borderRadius: 20, color: active ? "#FFF" : c, padding: "5px 16px", fontSize: 10 }}>
                  {t.toUpperCase()}
                </button>
              );
            })}
            {filter && !result && (
              <button className="pill" onClick={() => roll(questions.filter(q => q.theme === filter))} disabled={rolling}
                style={{ ...BTN.base, background: "#FF6600", border: "none", borderRadius: 20, color: "#FFF", padding: "5px 16px", fontSize: 10, boxShadow: "0 3px 10px rgba(255,102,0,0.45)" }}>
                ⚄ FROM THEME
              </button>
            )}
          </div>

          {/* ── ROLLING ── */}
          {rolling && rollQ && (
            <div style={{ background: "#111133", border: "4px solid #BB00FF", borderRadius: 18, padding: "28px 32px", marginBottom: 22, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: "-130%", right: 0, height: 4, background: "linear-gradient(90deg, transparent, #FF00FF, #FFFFFF, #FF00FF, transparent)", animation: "sweep 0.18s linear infinite" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                <span style={{ background: TC[rollQ.theme] || "#0044FF", color: "#FFF", borderRadius: 20, padding: "5px 16px", fontSize: 11, fontFamily: "monospace", fontWeight: 900 }}>{rollQ.theme.toUpperCase()}</span>
                <span style={{ fontFamily: "monospace", fontSize: 20, fontWeight: 900, color: "#CC88FF" }}>Q{rollQ.id}</span>
                <span style={{ marginLeft: "auto", fontFamily: "monospace", fontSize: 12, color: "#553388" }}>{rollQ.id} / {total}</span>
              </div>
              <div style={{ fontSize: 24, lineHeight: 1.55, color: "#9966CC", fontStyle: "italic", minHeight: 72 }}>{rollQ.text}</div>
              <div style={{ marginTop: 22, display: "flex", gap: 14 }}>
                <div style={{ height: 60, flex: 1, background: "#0A2010", border: "3px solid #1A5030", borderRadius: 12, opacity: 0.5 }} />
                <div style={{ height: 60, flex: 1, background: "#200A0A", border: "3px solid #501A1A", borderRadius: 12, opacity: 0.5 }} />
              </div>
              <div style={{ marginTop: 14, fontFamily: "monospace", fontSize: 13, color: "#7744AA", letterSpacing: 5, textAlign: "center" }}>SEARCHING · · ·</div>
            </div>
          )}

          {/* ── QUESTION CARD ── */}
          {result && !rolling && (
            <div key={result.id} style={{ background: "#FFFFFF", border: `4px solid ${color}`, borderRadius: 20, padding: "36px 40px", marginBottom: 22, animation: "riseIn 0.4s cubic-bezier(0.22,1,0.36,1) both", boxShadow: "0 8px 40px rgba(0,0,0,0.13)" }}>

              {/* Meta */}
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24, flexWrap: "wrap" }}>
                <span style={{ background: color + "18", color, border: `2px solid ${color}`, borderRadius: 20, padding: "6px 20px", fontSize: 12, fontFamily: "monospace", fontWeight: 900, letterSpacing: 2 }}>
                  {result.theme.toUpperCase()}
                </span>
                <span style={{ fontFamily: "monospace", fontSize: 28, fontWeight: 900, color: "#CCC" }}>Q{result.id}</span>
                {saved[result.id]?.done && (
                  <span style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 900, color: "#FFF", background: saved[result.id].answer === "TRUE" ? "#008800" : "#CC0000", borderRadius: 20, padding: "5px 18px" }}>
                    {saved[result.id].answer === "TRUE" ? "✓ TRUE" : `✗ FALSE · ${saved[result.id].sev?.toUpperCase()}`}
                  </span>
                )}
                <span style={{ marginLeft: "auto", fontFamily: "monospace", fontSize: 12, color: "#BBB" }}>{result.id} / {total}</span>
              </div>

              {/* ── STATEMENT ── fills the card */}
              <div style={{ fontSize: 30, lineHeight: 1.48, color: "#111", marginBottom: 38, fontWeight: 400, animation: "fadeUp 0.3s 0.06s both" }}>
                {result.text}
              </div>

              {/* ── TRUE / FALSE BUTTONS ── dominant */}
              <div style={{ display: "flex", gap: 20, marginBottom: 10 }}>
                {[
                  { val: "TRUE",  activeBg: "#008800", idleBg: "#F0FFF4", border: "#008800", activeText: "#FFF", idleText: "#008800", glow: "rgba(0,136,0,0.45)" },
                  { val: "FALSE", activeBg: "#CC0000", idleBg: "#FFF5F5", border: "#CC0000", activeText: "#FFF", idleText: "#CC0000", glow: "rgba(204,0,0,0.45)" },
                ].map(({ val, activeBg, idleBg, border, activeText, idleText, glow }) => {
                  const on = draft.answer === val;
                  return (
                    <button key={val} className="tf" onClick={() => toggleAnswer(val)}
                      style={{ flex: 1, background: on ? activeBg : idleBg, border: `4px solid ${border}`, borderRadius: 16, color: on ? activeText : idleText, padding: "30px 0", fontSize: 30, fontFamily: "monospace", fontWeight: 900, letterSpacing: 8, cursor: "pointer", boxShadow: on ? `0 6px 28px ${glow}` : "0 2px 6px rgba(0,0,0,0.07)", animation: on ? "popIn 0.18s both" : "none", transition: "all 0.14s" }}>
                      {val}
                    </button>
                  );
                })}
              </div>

              {/* Follow-up */}
              {draft.answer && (
                <div style={{ marginTop: 28, background: draft.answer === "TRUE" ? "#F0FFF4" : "#FFF5F5", border: `3px solid ${draft.answer === "TRUE" ? "#00CC44" : "#FF3333"}`, borderRadius: 16, padding: "24px 28px", animation: "fadeUp 0.28s both" }}>
                  <div style={{ fontSize: 13, fontFamily: "monospace", letterSpacing: 2, fontWeight: 900, color: draft.answer === "TRUE" ? "#007700" : "#CC0000", marginBottom: 10 }}>
                    {draft.answer === "TRUE" ? "✓ WHAT WORKS — TELL US MORE" : "✗ WHAT IS THE ISSUE — BE SPECIFIC"}
                  </div>
                  <div style={{ fontSize: 16, color: draft.answer === "TRUE" ? "#336644" : "#883333", marginBottom: 16, fontStyle: "italic", lineHeight: 1.55 }}>
                    {draft.answer === "TRUE" ? result.truePrompt : result.falsePrompt}
                  </div>
                  <textarea value={draft.note || ""} onChange={e => setDraft(d => ({ ...d, note: e.target.value }))} placeholder="Type your observation here..." rows={3}
                    style={{ width: "100%", boxSizing: "border-box", background: "#FFF", border: `2px solid ${draft.answer === "TRUE" ? "#00BB44" : "#FF3333"}`, borderRadius: 10, padding: "13px 16px", fontSize: 16, fontFamily: "'Georgia', serif", lineHeight: 1.55, color: "#111", outline: "none", resize: "vertical" }} />

                  {draft.answer === "FALSE" && (
                    <div style={{ marginTop: 18 }}>
                      <div style={{ fontSize: 11, fontFamily: "monospace", letterSpacing: 2, color: "#AA4400", marginBottom: 12, fontWeight: 900 }}>SEVERITY OF ISSUE</div>
                      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                        {SEVERITY.map(s => {
                          const on = draft.sev === s.val;
                          return (
                            <button key={s.val} className="tf" onClick={() => toggleSev(s.val)}
                              style={{ flex: 1, background: on ? s.color : s.bg, border: `3px solid ${s.ring}`, borderRadius: 12, color: on ? "#FFF" : s.color, padding: "14px 0", fontSize: 15, fontFamily: "monospace", fontWeight: 900, letterSpacing: 2, cursor: "pointer", boxShadow: on ? `0 4px 16px ${s.ring}99` : "none" }}>
                              {s.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div style={{ marginTop: 18, display: "flex", gap: 14, alignItems: "center" }}>
                    <button onClick={submit} disabled={!canSubmit}
                      style={{ ...BTN.base, background: canSubmit ? (draft.answer === "TRUE" ? "#008800" : "#CC0000") : "#CCCCCC", color: "#FFF", padding: "13px 30px", fontSize: 14, cursor: canSubmit ? "pointer" : "not-allowed", boxShadow: canSubmit ? "0 4px 16px rgba(0,0,0,0.22)" : "none" }}>
                      SUBMIT OBSERVATION
                    </button>
                    {!canSubmit && (
                      <span style={{ fontFamily: "monospace", fontSize: 11, color: "#AAA" }}>
                        {!draft.note?.trim() ? "add your observation above" : draft.answer === "FALSE" && !draft.sev ? "select a severity level" : ""}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Nav */}
              <div style={{ display: "flex", gap: 10, marginTop: 24, borderTop: "2px solid #EEE", paddingTop: 18, alignItems: "center" }}>
                {result.id > 1 && (
                  <button className="row-btn" onClick={() => { const p = questions.find(q => q.id === result.id - 1); if (p) open(p); }}
                    style={{ ...BTN.base, background: "#F0F0F8", border: "2px solid #CCCCDD", color: "#555", padding: "9px 20px", fontSize: 12 }}>← PREV</button>
                )}
                {result.id < total && (
                  <button className="row-btn" onClick={() => { const n = questions.find(q => q.id === result.id + 1); if (n) open(n); }}
                    style={{ ...BTN.base, background: "#F0F0F8", border: "2px solid #CCCCDD", color: "#555", padding: "9px 20px", fontSize: 12 }}>NEXT →</button>
                )}
                <button className="row-btn" onClick={() => roll()} disabled={rolling}
                  style={{ ...BTN.base, marginLeft: "auto", background: "#9900CC", color: "#FFF", padding: "9px 20px", fontSize: 12, boxShadow: "0 3px 10px rgba(153,0,204,0.35)" }}>↺ NEW RANDOM</button>
              </div>
            </div>
          )}

          {notFound && (
            <div style={{ background: "#FFF0F0", border: "3px solid #CC0000", borderRadius: 12, padding: "16px 24px", marginBottom: 22, fontFamily: "monospace", fontSize: 14, color: "#CC0000", fontWeight: 900 }}>
              No question found for "{input}". Enter a number between 1 and {total}.
            </div>
          )}

          {/* History */}
          {history.length > 0 && (
            <div style={{ marginBottom: 22 }}>
              <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", marginBottom: 9, fontFamily: "monospace" }}>RECENTLY VIEWED</div>
              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {history.map(h => {
                  const r = saved[h.id];
                  const c = TC[h.theme] || "#0044FF";
                  const isActive = result?.id === h.id;
                  return (
                    <button key={h.id} className="pill" onClick={() => { if (!rolling) { open(h); setNF(false); } }}
                      style={{ ...BTN.base, background: isActive ? "#111133" : "#FFF", border: `2px solid ${r?.done ? (r.answer === "TRUE" ? "#008800" : "#CC0000") : c}`, borderRadius: 20, color: isActive ? "#FFF" : r?.done ? (r.answer === "TRUE" ? "#008800" : "#CC0000") : c, padding: "5px 16px", fontSize: 11 }}>
                      Q{h.id} {r?.done ? (r.answer === "TRUE" ? "✓" : "✗") : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Home grid */}
          {!result && !rolling && !notFound && (
            <div>
              <div style={{ fontSize: 10, letterSpacing: 2, color: "#999", marginBottom: 14, fontFamily: "monospace" }}>THEME INDEX — CLICK ANY TILE TO ROLL A QUESTION</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 10 }}>
                {themes.map(t => {
                  const c = TC[t] || "#0044FF";
                  const qs = questions.filter(q => q.theme === t);
                  const done = qs.filter(q => saved[q.id]?.done).length;
                  const flagged = qs.filter(q => saved[q.id]?.done && saved[q.id]?.answer === "FALSE").length;
                  return (
                    <div key={t} className="tile" onClick={() => roll(qs)} style={{ background: "#FFF", border: `3px solid ${c}`, borderLeft: `8px solid ${c}`, borderRadius: 12, padding: "14px 16px", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.07)", transition: "all 0.14s" }}>
                      <div style={{ fontSize: 13, fontWeight: 900, color: c, marginBottom: 5 }}>{t}</div>
                      <div style={{ fontSize: 11, color: "#888", fontFamily: "monospace" }}>
                        {qs.length} Qs{done > 0 ? ` · ${done} done` : ""}
                        {flagged > 0 ? <span style={{ color: "#CC0000", fontWeight: 900 }}> · {flagged} ⚑</span> : ""}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Filtered list */}
          {filter && !result && !rolling && (
            <div style={{ marginTop: 22 }}>
              <div style={{ fontSize: 10, letterSpacing: 2, color: "#888", marginBottom: 13, fontFamily: "monospace" }}>
                {filter.toUpperCase()} · {questions.filter(q => q.theme === filter).length} QUESTIONS
              </div>
              {questions.filter(q => q.theme === filter).map((q, i) => {
                const r = saved[q.id];
                const c = TC[q.theme] || "#0044FF";
                return (
                  <div key={q.id} className="tile" onClick={() => open(q)} style={{ background: "#FFF", border: `2px solid ${r?.done ? (r.answer === "TRUE" ? "#008800" : "#CC0000") : c}`, borderRadius: 12, padding: "14px 20px", marginBottom: 8, cursor: "pointer", display: "flex", alignItems: "flex-start", gap: 16, animation: `fadeUp 0.25s ${i * 0.035}s both`, boxShadow: "0 2px 6px rgba(0,0,0,0.06)", transition: "all 0.14s" }}>
                    <span style={{ fontFamily: "monospace", fontSize: 15, fontWeight: 900, color: r?.done ? (r.answer === "TRUE" ? "#008800" : "#CC0000") : c, minWidth: 36 }}>
                      Q{q.id}{r?.done ? (r.answer === "TRUE" ? " ✓" : " ✗") : ""}
                    </span>
                    <span style={{ fontSize: 16, color: "#333", fontStyle: "italic", lineHeight: 1.5 }}>{q.text}</span>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      )}
    </div>
  );
}
