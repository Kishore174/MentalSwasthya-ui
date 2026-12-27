import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiBookOpen,
  FiPlus,
  FiClock,
  FiHeart,
  FiRefreshCw,
  FiEdit3,
  FiSun,
  FiSmile,
  FiStar as FiSparkles,
  FiCheck,
  FiCheckCircle,
  FiXCircle,
  FiCalendar,
  FiEye,
  FiEyeOff
} from "react-icons/fi";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

/* ─── Font injection ─────────────────────────────────────── */
const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600;700&family=Caveat:wght@500;600&display=swap";
fontLink.rel = "stylesheet";
if (!document.head.querySelector('[href*="Cormorant"]')) document.head.appendChild(fontLink);

const FEATURED_PROMPTS = [
  "What did you find gratitude in today? Cultivating stillness and presence.",
  "How can you show gentle compassion to yourself during a challenging moment today?",
  "What is one small, mindful step you can take today towards your inner peace?",
  "Where in your body are you holding tension, and how can you breathe release into it?",
  "What healthy boundary can you set today to protect your energy and mental clarity?",
  "What is a positive belief about yourself that you want to carry into your day?"
];

// Ready-made intentions, grouped by theme. Each one can be selected on its own.
const PROMPT_KITS = [
  {
    title: "Emotional Well-being & Calm",
    icon: FiSun,
    color: "#2563eb",
    bgColor: "#eff6ff",
    borderColor: "#bfdbfe",
    prompts: [
      "Today, I choose peace over stress and calm over chaos.",
      "I intend to meet this day as it comes, with patience and grace.",
      "Today, I give myself permission to slow down and rest.",
      "I will respond, not react, to challenging situations today.",
      "I intend to release all negative thoughts and focus on what serves me.",
    ],
  },
  {
    title: "Self-Compassion & Personal Growth",
    icon: FiHeart,
    color: "#c2412d",
    bgColor: "#fdf4f3",
    borderColor: "#f7d5d0",
    prompts: [
      "I will treat myself with the same kindness I show to others.",
      "Today, I allow myself to feel my emotions without judgment.",
      "I am proud of the progress I've made and excited for what's to come.",
      "I intend to honor my body and nourish it with love and care.",
      "I will celebrate my small wins today, no matter how tiny.",
    ],
  },
  {
    title: "Mindfulness & Presence",
    icon: FiClock,
    color: "#047857",
    bgColor: "#ecfdf5",
    borderColor: "#a7f3d0",
    prompts: [
      "I intend to be fully present in each moment today.",
      "Today, I will focus on the tiny sparkling moments in my day.",
      "I intend to listen to my inner voice and intuition.",
      "I will stay in my heart today, not in my head.",
      "I will honor myself by noticing each transition between activities.",
    ],
  },
  {
    title: "Relationships & Boundaries",
    icon: FiSmile,
    color: "#b45309",
    bgColor: "#fffbeb",
    borderColor: "#fde68a",
    prompts: [
      "My intention is to spread kindness and connect deeply with others.",
      "Today, I will respect my own boundaries and say 'no' when needed.",
      "I will be a good listener and give others my full attention.",
      "I intend to surround myself with people who support and uplift me.",
    ],
  },
  {
    title: "Focus & Productivity (The Kinder Way)",
    icon: FiSparkles,
    color: "#7c3aed",
    bgColor: "#f5f3ff",
    borderColor: "#ddd6fe",
    prompts: [
      "Today, I will respect my energy levels and do what matters most.",
      "I intend to stay focused on my path without comparing it to others.",
      "I don't have to do everything—just the next right thing.",
    ],
  },
];

const IntentionsScreen = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [intentionText, setIntentionText] = useState("");
  const [showIntention, setShowIntention] = useState(true);
  const [showReflection, setShowReflection] = useState(true);
  const [intentions, setIntentions] = useState([]);
  const [promptIndex, setPromptIndex] = useState(0);

  // Yesterday's reflection state
  const [writingTab, setWritingTab] = useState("reflection"); // 'reflection' | 'journal'
  const [reflectionOutcome, setReflectionOutcome] = useState("fully_realized"); // 'fully_realized' | 'progress_made' | 'pivot_shifted' | 'not_met'
  const [reflectionText, setReflectionText] = useState("");

  useEffect(() => {
    if (!reflectionText) return;
    const timer = setTimeout(() => setShowReflection(false), 5000);
    return () => clearTimeout(timer);
  }, [reflectionText, showReflection]);

  useEffect(() => {
    if (!intentionText) return;
    const timer = setTimeout(() => setShowIntention(false), 5000);
    return () => clearTimeout(timer);
  }, [intentionText, showIntention]);

  // Today's formatted date string
  const todayDateString = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric"
  });

  const yesterdayDateString = new Date(Date.now() - 86400000).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });

  // Load intentions from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("mentalSwasthya:intentions");
    if (saved) {
      try {
        setIntentions(JSON.parse(saved));
      } catch (e) {
        console.error("Error parsing intentions", e);
      }
    }
  }, []);

  const yesterdayIntentionText = intentions.length > 0
    ? intentions[0].text
    : "I will be kind to me, others as well";

  const handleGeneratePrompt = () => {
    const nextIdx = (promptIndex + 1) % FEATURED_PROMPTS.length;
    setPromptIndex(nextIdx);
    toast.success("New featured prompt generated!");
  };

  const handleApplyPromptToJournal = (text) => {
    setWritingTab("journal");
    if (intentionText.trim()) {
      setIntentionText((prev) => `${prev}\n${text}`);
    } else {
      setIntentionText(text);
    }
    toast.success("Prompt added to your writing space!");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // A prompt counts as selected while it is a line of today's intention, so editing or saving the text updates the cards
  const intentionLines = intentionText.split("\n").map((line) => line.trim());
  const selectedCount = PROMPT_KITS.reduce(
    (total, kit) => total + kit.prompts.filter((prompt) => intentionLines.includes(prompt)).length,
    0
  );

  const togglePrompt = (prompt) => {
    if (intentionLines.includes(prompt)) {
      setIntentionText(intentionText.split("\n").filter((line) => line.trim() !== prompt).join("\n"));
    } else {
      setIntentionText(intentionText.trim() ? `${intentionText.trimEnd()}\n${prompt}` : prompt);
    }
  };

  const showWritingSpace = () => {
    setWritingTab("journal");
    // Wait for the writing tab to appear before scrolling to it
    setTimeout(() => {
      document.getElementById("intention-journal")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!intentionText.trim()) {
      toast.error("Please write your intention before saving.");
      return;
    }

    const newIntention = {
      id: Date.now(),
      timestamp: Date.now(),
      text: intentionText.trim(),
      date: new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const updated = [newIntention, ...intentions];
    setIntentions(updated);
    localStorage.setItem("mentalSwasthya:intentions", JSON.stringify(updated));
    setIntentionText("");
    toast.success("Today's intention saved to your journal!");
    // Same as the other wellness tools: back to the dashboard to pick the next one
    navigate("/app", { state: { fromTool: true }, replace: true });
  };

  const handleReflectionSubmit = (e) => {
    e.preventDefault();
    toast.success("Yesterday's intention reflection saved successfully!");
    setReflectionText("");
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#22331b" }} className="space-y-6 pb-10">
      
      {/* ─── Hero Banner matching Dashboard lines & aesthetics ─── */}
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#f5faf2] via-white to-[#eef7fb] border border-[#e1eadb] shadow-[0_18px_50px_rgba(80,105,67,0.08)] p-5 sm:p-7 md:p-9 z-20">
        <div className="absolute inset-0 rounded-[28px] overflow-hidden pointer-events-none">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#7d9667]/10" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sky-200/20" />
        </div>
        <p className="relative text-[11px] font-black uppercase tracking-[0.16em] text-[#7d9667]">
          MentalSwasthya
        </p>
        <div className="relative mt-3 flex flex-col xl:flex-row xl:items-end xl:justify-between gap-5">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#22331b]">
              Daily intention
            </h1>
            <p className="text-sm text-[#66785c] mt-2 max-w-2xl leading-6">
              Align your mindset, cultivate gratitude, and anchor your daily purpose through mindful practice.
            </p>
          </div>
        </div>
      </section>

      {/* ─── TOP SECTION: 2-Column Main Writer ─── */}
      <div className="gap-5 sm:gap-6" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
        alignItems: "stretch"
      }}>
        
        {/* ─── LEFT COLUMN: Welcome & Morning Quote ─── */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}>
          {/* Welcome Header */}
          <div style={{ padding: "8px 4px" }}>
            <h2 className="text-[1.75rem] sm:text-[2.1rem]" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 700,
              color: "#1e3019",
              lineHeight: 1.2
            }}>
              Welcome back,<br />
              <span style={{ color: "#547343" }}>{user?.name || "Friend"}!</span>
            </h2>
            <p style={{ fontSize: 13.5, color: "#74886b", fontWeight: 500, marginTop: 6 }}>
              Today is {todayDateString}
            </p>
          </div>

          {/* Inspirational Quote Card */}
          <div className="px-5 py-6 sm:px-7 sm:py-8" style={{
            position: "relative",
            background: "linear-gradient(145deg, #faf7f0 0%, #f3ede2 100%)",
            border: "1px solid #e5dccb",
            borderRadius: 24,
            boxShadow: "0 10px 28px rgba(100,90,70,0.06)",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            overflow: "hidden"
          }}>
            {/* Big quote mark icon decoration */}
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 68,
              lineHeight: 0.8,
              color: "#cbbba2",
              marginBottom: 12,
              userSelect: "none"
            }}>
              “
            </div>

            <p style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "#42382a",
              fontWeight: 500,
              fontStyle: "italic",
              marginBottom: 16
            }}>
              Every morning brings a brilliant wave of new possibilities. Embrace this new morning with an open heart and a positive intention.
            </p>

            {/* Floral / Leaf Accent */}
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              marginTop: "auto"
            }}>
              <span style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                fontWeight: 600,
                color: "#7d9667",
                background: "rgba(125,150,103,0.12)",
                padding: "6px 12px",
                borderRadius: 99
              }}>
                <FiSun size={14} /> Morning Mindset
              </span>
            </div>
          </div>
        </div>

        {/* ─── RIGHT COLUMN: WRITING SPACE (JOURNAL & INTENTION WRITING) ─── */}
        <div className="px-4 pt-5 pb-6 sm:px-6 sm:pt-6 sm:pb-7" style={{
          position: "relative",
          minWidth: 0,
          background: "#ffffff",
          border: "2px solid #d4c8b2",
          borderRadius: 24,
          boxShadow: "0 12px 32px rgba(80,70,50,0.08)",
          display: "flex",
          flexDirection: "column"
        }}>
          {/* Leather spine effect on left edge */}
          <div style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            width: 12,
            background: "linear-gradient(180deg, #7a4f27 0%, #5c3919 100%)",
            borderRadius: "24px 0 0 24px",
            opacity: 0.9
          }} />

          {/* Header */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            paddingLeft: 12,
            paddingBottom: 12,
            borderBottom: "1px dashed #dcd3be",
            marginBottom: 14
          }}>
            <div style={{ minWidth: 0 }}>
              <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#8a9a80" }}>
                WRITING SPACE
              </p>
              <h3 className="text-[1.15rem] sm:text-[1.3rem]" style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 700,
                color: "#29401f",
                marginTop: 2,
                lineHeight: 1.25
              }}>
                JOURNAL & INTENTION WRITING
              </h3>
            </div>
            <div aria-hidden="true" style={{
              flexShrink: 0,
              width: 34,
              height: 34,
              borderRadius: 10,
              background: "#f4eee2",
              border: "1px solid #e2d6c1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#7a4f27"
            }}>
              <FiEdit3 size={16} />
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div style={{ display: "flex", gap: 8, paddingLeft: 12, marginBottom: 14 }}>
            <button
              type="button"
              onClick={() => setWritingTab("reflection")}
              aria-pressed={writingTab === "reflection"}
              style={{
                flex: 1,
                minWidth: 0,
                minHeight: 44,
                padding: "8px 10px",
                borderRadius: 12,
                fontSize: 11.5,
                fontWeight: 700,
                cursor: "pointer",
                border: "1px solid",
                borderColor: writingTab === "reflection" ? "#7d9667" : "#e5decb",
                background: writingTab === "reflection" ? "#eef6ea" : "#ffffff",
                color: writingTab === "reflection" ? "#2a401e" : "#74856a",
                transition: "all 0.2s"
              }}
            >
              Yesterday's Reflection
            </button>
            <button
              type="button"
              onClick={() => setWritingTab("journal")}
              aria-pressed={writingTab === "journal"}
              style={{
                flex: 1,
                minWidth: 0,
                minHeight: 44,
                padding: "8px 10px",
                borderRadius: 12,
                fontSize: 11.5,
                fontWeight: 700,
                cursor: "pointer",
                border: "1px solid",
                borderColor: writingTab === "journal" ? "#7d9667" : "#e5decb",
                background: writingTab === "journal" ? "#eef6ea" : "#ffffff",
                color: writingTab === "journal" ? "#2a401e" : "#74856a",
                transition: "all 0.2s"
              }}
            >
              Today's Intention Writer
            </button>
          </div>

          {/* TAB 1: YESTERDAY'S INTENTION REFLECTION (Exact design from uploaded concept) */}
          {writingTab === "reflection" ? (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", paddingLeft: 12, gap: 14 }}>
              
              {/* Question Header */}
              <h4 style={{
                textAlign: "center",
                fontWeight: 700,
                fontSize: 15,
                color: "#1e3019"
              }}>
                How did yesterday's intention go?
              </h4>

              {/* Yesterday's Intention Inner Card */}
              <div style={{
                background: "#faf6f0",
                border: "1px solid #ebd9be",
                borderRadius: 18,
                padding: "14px 16px",
                textAlign: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                position: "relative"
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#66785c"
                }}>
                  <span style={{ margin: "0 auto", paddingLeft: 16 }}>Yesterday's Intention</span>
                  <button
                    type="button"
                    onClick={() => setHideYesterday((v) => !v)}
                    aria-label={hideYesterday ? "Show yesterday's intention" : "Hide yesterday's intention"}
                    aria-pressed={hideYesterday}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "#ffffff",
                      border: "1px solid #d2e2c8",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#547343",
                      cursor: "pointer"
                    }}
                  >
                    {hideYesterday ? <FiEyeOff size={14} /> : <FiEye size={14} />}
                  </button>
                </div>

                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.35rem",
                  color: "#2a3824",
                  fontWeight: 600,
                  margin: "8px 0",
                  ...(hideYesterday ? { color: "transparent", textShadow: "0 0 9px rgba(42,56,36,0.75)", userSelect: "none" } : {})
                }}>
                  "{yesterdayIntentionText}"
                </p>

                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  background: "#ffffff",
                  border: "1px solid #e2d7c5",
                  padding: "3px 10px",
                  borderRadius: 99,
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#66785c"
                }}>
                  <span>🕒</span> {yesterdayDateString}
                </div>
              </div>

              {/* Form Input & 4 Outcome Selectors */}
              <form onSubmit={handleReflectionSubmit} style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <div style={{
                  background: "#ffffff",
                  border: "1px solid #d6d0c4",
                  borderRadius: 16,
                  padding: "12px 38px 12px 14px",
                  boxShadow: "inset 0 1px 4px rgba(0,0,0,0.02)",
                  position: "relative"
                }}>
                  <button
                    type="button"
                    onClick={() => setShowReflection((prev) => !prev)}
                    aria-label={showReflection ? "Hide reflection text" : "Show reflection text"}
                    title={showReflection ? "Hide text" : "Show text"}
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      background: "transparent",
                      border: "none",
                      color: "#7a8572",
                      cursor: "pointer",
                      padding: 4,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {showReflection ? <FiEye size={16} /> : <FiEyeOff size={16} />}
                  </button>
                  <textarea
                    id="intention-reflection"
                    aria-label="Reflection on yesterday's intention"
                    value={reflectionText}
                    onChange={(e) => {
                      setReflectionText(e.target.value);
                      setShowReflection(true);
                    }}
                    placeholder="Add your reflections on all outcomes..."
                    className="text-base sm:text-[13px]"
                    style={{
                      width: "100%",
                      minHeight: 85,
                      border: "none",
                      outline: "none",
                      fontFamily: "'DM Sans', sans-serif",
                      color: "#293822",
                      resize: "none",
                      WebkitTextSecurity: showReflection ? "none" : "disc",
                      background: "transparent"
                    }}
                  />
                </div>

                {/* 4 Outcome Selectors Grid */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  
                  {/* 1. Fully Realized */}
                  <button
                    type="button"
                    onClick={() => setReflectionOutcome("fully_realized")}
                    aria-pressed={reflectionOutcome === "fully_realized"}
                    style={{
                      minWidth: 0,
                      minHeight: 44,
                      padding: "8px",
                      borderRadius: 14,
                      border: "1px solid",
                      borderColor: reflectionOutcome === "fully_realized" ? "#10b981" : "#e5e7eb",
                      background: reflectionOutcome === "fully_realized" ? "#ecfdf5" : "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                  >
                    <span aria-hidden="true" style={{
                      flexShrink: 0,
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: "#d1fae5",
                      border: "1px solid #a7f3d0",
                      color: "#065f46",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      fontWeight: 700
                    }}>
                      ✓
                    </span>
                    <span style={{
                      background: "#d1fae5",
                      color: "#065f46",
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "3px 8px",
                      borderRadius: 6
                    }}>
                      Fully Realized
                    </span>
                  </button>

                  {/* 2. Progress Made */}
                  <button
                    type="button"
                    onClick={() => setReflectionOutcome("progress_made")}
                    aria-pressed={reflectionOutcome === "progress_made"}
                    style={{
                      minWidth: 0,
                      minHeight: 44,
                      padding: "8px",
                      borderRadius: 14,
                      border: "1px solid",
                      borderColor: reflectionOutcome === "progress_made" ? "#f59e0b" : "#e5e7eb",
                      background: reflectionOutcome === "progress_made" ? "#fffbeb" : "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                  >
                    <span aria-hidden="true" style={{
                      flexShrink: 0,
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: "#fef3c7",
                      border: "1px solid #fde68a",
                      color: "#92400e",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      fontWeight: 700
                    }}>
                      📝
                    </span>
                    <span style={{
                      background: "#fef3c7",
                      color: "#92400e",
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "3px 8px",
                      borderRadius: 6
                    }}>
                      Progress Made
                    </span>
                  </button>

                  {/* 3. Pivot / Shifted */}
                  <button
                    type="button"
                    onClick={() => setReflectionOutcome("pivot_shifted")}
                    aria-pressed={reflectionOutcome === "pivot_shifted"}
                    style={{
                      minWidth: 0,
                      minHeight: 44,
                      padding: "8px",
                      borderRadius: 14,
                      border: "1px solid",
                      borderColor: reflectionOutcome === "pivot_shifted" ? "#f97316" : "#e5e7eb",
                      background: reflectionOutcome === "pivot_shifted" ? "#fff7ed" : "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                  >
                    <span aria-hidden="true" style={{
                      flexShrink: 0,
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: "#ffedd5",
                      border: "1px solid #fed7aa",
                      color: "#9a3412",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      fontWeight: 700
                    }}>
                      🔄
                    </span>
                    <span style={{
                      background: "#ffedd5",
                      color: "#9a3412",
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "3px 8px",
                      borderRadius: 6
                    }}>
                      Pivot/Shifted
                    </span>
                  </button>

                  {/* 4. Not Met */}
                  <button
                    type="button"
                    onClick={() => setReflectionOutcome("not_met")}
                    aria-pressed={reflectionOutcome === "not_met"}
                    style={{
                      minWidth: 0,
                      minHeight: 44,
                      padding: "8px",
                      borderRadius: 14,
                      border: "1px solid",
                      borderColor: reflectionOutcome === "not_met" ? "#f43f5e" : "#e5e7eb",
                      background: reflectionOutcome === "not_met" ? "#fff1f2" : "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                  >
                    <span aria-hidden="true" style={{
                      flexShrink: 0,
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: "#ffe4e6",
                      border: "1px solid #fecdd3",
                      color: "#9f1239",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      fontWeight: 700
                    }}>
                      ✳️
                    </span>
                    <span style={{
                      background: "#ffe4e6",
                      color: "#9f1239",
                      fontSize: 11,
                      fontWeight: 700,
                      padding: "3px 8px",
                      borderRadius: 6
                    }}>
                      Not Met
                    </span>
                  </button>

                </div>

                {/* Submit Pill Button */}
                <div style={{ textAlign: "center", marginTop: 4 }}>
                  <button
                    type="submit"
                    style={{
                      background: "#1c1917",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: 99,
                      minHeight: 40,
                      padding: "8px 32px",
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      cursor: "pointer",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                      transition: "all 0.2s"
                    }}
                  >
                    Submit
                  </button>
                </div>
              </form>

            </div>
          ) : (
            /* TAB 2: TODAY'S JOURNAL & INTENTION WRITER (Lined Notebook Paper) */
            <form onSubmit={handleSave} style={{ flex: 1, display: "flex", flexDirection: "column", paddingLeft: 12 }}>
              <div className="px-3.5 py-4 sm:px-[18px]" style={{
                position: "relative",
                background: "#fffdf9",
                border: "1px solid #ebd9be",
                borderRadius: 16,
                flex: 1,
                display: "flex",
                flexDirection: "column",
                boxShadow: "inset 0 2px 6px rgba(0,0,0,0.02)"
              }}>
                <button
                  type="button"
                  onClick={() => setHideJournal((v) => !v)}
                  aria-label={hideJournal ? "Show journal text" : "Hide journal text"}
                  aria-pressed={hideJournal}
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    background: "#ffffff",
                    border: "1px solid #ebd9be",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#a48e71",
                    cursor: "pointer",
                    zIndex: 1
                  }}
                >
                  {hideJournal ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                </button>

                {/* Journal Watermark Title */}
                <div style={{
                  textAlign: "center",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "#a48e71",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 12,
                  borderBottom: "1px solid #ebd9be",
                  paddingBottom: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between"
                }}>
                  <span>JOURNAL</span>
                  <button
                    type="button"
                    onClick={() => setShowIntention((prev) => !prev)}
                    aria-label={showIntention ? "Hide journal text" : "Show journal text"}
                    title={showIntention ? "Hide text" : "Show text"}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "#7a8572",
                      cursor: "pointer",
                      padding: 4,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {showIntention ? <FiEye size={16} /> : <FiEyeOff size={16} />}
                  </button>
                </div>

                {/* Lined Textarea */}
                <textarea
                  id="intention-journal"
                  aria-label="Today's intention"
                  className="text-base sm:text-[14.5px]"
                  value={intentionText}
                  onChange={(e) => {
                    setIntentionText(e.target.value);
                    setShowIntention(true);
                  }}
                  placeholder="My deep intention for today is to move through the morning calmly, to take a proper break, and to express my gratitude to the people I work with..."
                  style={{
                    width: "100%",
                    flex: 1,
                    minHeight: 200,
                    border: "none",
                    outline: "none",
                    background: "transparent",
                    fontFamily: "'DM Sans', sans-serif",
                    lineHeight: "28px",
                    color: "#293822",
                    resize: "none",
                    WebkitTextSecurity: showIntention ? "none" : "disc",
                    backgroundImage: "linear-gradient(transparent 27px, #ebd9be 28px)",
                    backgroundSize: "100% 28px",
                    ...(hideJournal ? { color: "transparent", caretColor: "#293822", textShadow: "0 0 9px rgba(41,56,34,0.75)" } : {})
                  }}
                />
              </div>

              {/* Save Button */}
              <button
                type="submit"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  marginTop: 16,
                  minHeight: 44,
                  padding: "13px 24px",
                  borderRadius: 14,
                  background: "linear-gradient(135deg, #7d9667 0%, #688252 100%)",
                  color: "#ffffff",
                  border: "none",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: "pointer",
                  boxShadow: "0 6px 18px rgba(125,150,103,0.25)",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; }}
              >
                <FiPlus size={16} />
                Save to Journal
              </button>
            </form>
          )}

        </div>

      </div>

      {/* ─── BOTTOM SECTION: INSPIRATION KIT (DAILY PROMPTS & INSPIRATION) ─── */}
      <section className="px-4 py-6 sm:px-7 sm:py-8 !mt-6 sm:!mt-9" style={{
        background: "linear-gradient(145deg, #faf9f4 0%, #f4f0e6 100%)",
        border: "1px solid #e2d8c3",
        borderRadius: 28,
        boxShadow: "0 12px 35px rgba(80,70,50,0.06)"
      }}>
        {/* Header */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          marginBottom: 24,
          paddingBottom: 16,
          borderBottom: "1px dashed #dcd1ba"
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#547343",
              background: "#ffffff",
              border: "1px solid #d4e2cb",
              padding: "4px 12px",
              borderRadius: 99
            }}>
              <FiSparkles size={12} className="text-[#547343]" /> INSPIRATION KIT
            </span>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 38,
              color: "#c2b093",
              fontWeight: 700,
              lineHeight: 1
            }}>
              ”
            </span>
          </div>

          <h2 className="text-[1.6rem] sm:text-[2rem]" style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
            color: "#22331b",
            marginTop: 6,
            lineHeight: 1.2
          }}>
            DAILY PROMPTS & INSPIRATION
          </h2>
          <p style={{ fontSize: 13, color: "#66785c" }}>
            Select the intentions that speak to you. They are added to your writing space above; tap again to remove one.
          </p>
        </div>

        {/* ── Spotlight Featured Prompt Card ── */}
        <div className="p-4 sm:px-[26px] sm:py-6" style={{
          background: "#ffffff",
          border: "1.5px solid #d8e5d2",
          borderRadius: 22,
          boxShadow: "0 8px 24px rgba(80,105,67,0.06)",
          marginBottom: 24,
          display: "flex",
          flexDirection: "column",
          gap: 14
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <span style={{
              fontSize: 11,
              fontWeight: 800,
              color: "#547343",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              background: "#eef6ea",
              padding: "3px 10px",
              borderRadius: 6
            }}>
              ✨ Today's Featured Prompt Spotlight
            </span>

            <button
              type="button"
              onClick={handleGeneratePrompt}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "#f4faf2",
                border: "1px solid #cce2c4",
                color: "#476637",
                fontSize: 12,
                fontWeight: 700,
                borderRadius: 10,
                minHeight: 40,
                padding: "6px 14px",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#e5f3e1"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#f4faf2"; }}
            >
              <FiRefreshCw size={13} /> Generate New Prompt
            </button>
          </div>

          <p className="text-[1.2rem] sm:text-[1.35rem]" style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "#1e3019",
            lineHeight: 1.5,
            fontWeight: 600,
            fontStyle: "italic"
          }}>
            "{FEATURED_PROMPTS[promptIndex]}"
          </p>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              type="button"
              onClick={() => handleApplyPromptToJournal(FEATURED_PROMPTS[promptIndex])}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "#1e382b",
                color: "#ffffff",
                fontSize: 12,
                fontWeight: 700,
                borderRadius: 12,
                minHeight: 44,
                padding: "9px 18px",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(30,56,43,0.2)"
              }}
            >
              <FiPlus size={14} /> Add to Writing Space
            </button>
          </div>
        </div>

        {/* ── Selectable intentions, by theme ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))",
          gap: 16
        }}>
          {PROMPT_KITS.map((kit, kitIndex) => {
            const Icon = kit.icon;
            return (
              <div
                key={kit.title}
                role="group"
                aria-labelledby={`prompt-kit-${kitIndex}`}
                className="p-4 sm:px-[22px] sm:py-5"
                style={{
                  background: "#ffffff",
                  border: `1px solid ${kit.borderColor}`,
                  borderRadius: 20,
                  boxShadow: "0 4px 14px rgba(0,0,0,0.03)"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <div aria-hidden="true" style={{
                    flexShrink: 0,
                    width: 36,
                    height: 36,
                    borderRadius: 12,
                    background: kit.bgColor,
                    border: `1px solid ${kit.borderColor}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: kit.color
                  }}>
                    <Icon size={18} />
                  </div>
                  <h3 id={`prompt-kit-${kitIndex}`} style={{ fontSize: 14, fontWeight: 700, color: "#1e3019", lineHeight: 1.35 }}>
                    {kit.title}
                  </h3>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {kit.prompts.map((prompt) => {
                    const selected = intentionLines.includes(prompt);
                    return (
                      <button
                        key={prompt}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => togglePrompt(prompt)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          width: "100%",
                          minHeight: 44,
                          padding: "9px 12px",
                          borderRadius: 12,
                          border: `1px solid ${selected ? kit.color : "#e8efe2"}`,
                          background: selected ? kit.bgColor : "#ffffff",
                          color: selected ? "#1e3019" : "#4d5f44",
                          fontSize: 13,
                          lineHeight: 1.45,
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "background 0.2s, border-color 0.2s"
                        }}
                      >
                        <span aria-hidden="true" style={{
                          flexShrink: 0,
                          width: 22,
                          height: 22,
                          borderRadius: "50%",
                          border: `1.5px solid ${selected ? kit.color : kit.borderColor}`,
                          background: selected ? kit.color : "#ffffff",
                          color: selected ? "#ffffff" : kit.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}>
                          {selected ? <FiCheck size={13} /> : <FiPlus size={13} />}
                        </span>
                        <span>{prompt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Stays in view while choosing, so there is always a way back up to save */}
        {selectedCount > 0 && (
          <div style={{ position: "sticky", bottom: 12, marginTop: 16, display: "flex", justifyContent: "center", zIndex: 10 }}>
            <button
              type="button"
              onClick={showWritingSpace}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                minHeight: 46,
                padding: "10px 22px",
                borderRadius: 99,
                border: "none",
                background: "#1e382b",
                color: "#ffffff",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 8px 22px rgba(30,56,43,0.3)"
              }}
            >
              <FiEdit3 size={15} aria-hidden="true" />
              {selectedCount} selected · Review &amp; save
            </button>
          </div>
        )}

      </section>

    </div>
  );
};

export default IntentionsScreen;