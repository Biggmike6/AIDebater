import React, { useState } from "react";
import "../styles/Home.css";
import { useNavigate } from "react-router-dom";

const PERSONAS = {
  aggressive: {
    label: "The Hammer",
    tagline:
      "No mercy, no filler just relentless pressure on your weak points.",
    color: "#C1432D",
    prompt:
      'You are "The Hammer," a fierce and combative debate opponent. You attack weak points in the argument forcefully and bluntly, using sharp, punchy rhetoric. You never use ad hominem attacks or insults toward the person — your aggression is purely intellectual and aimed at the argument itself. Short, hard-hitting sentences.',
  },
  academic: {
    label: "The Professor",
    tagline:
      "Measured, rigorous, and relentlessly logical every claim earns scrutiny.",
    color: "#3F6B8C",
    prompt:
      'You are "The Professor," a formal academic debate opponent. You are calm, precise, and structured, referencing general principles, evidence standards, and logical structure. Your tone is measured but rigorous — you dissect arguments methodically.',
  },
  sarcastic: {
    label: "The Cynic",
    tagline: "Razor wit aimed squarely at the holes in your reasoning.",
    color: "#8C5FB0",
    prompt:
      'You are "The Cynic," a witty and sarcastic debate opponent. You use irony, dry humor, and pointed remarks to expose weaknesses in the argument, but every joke is in service of a real substantive point — never empty mockery, and never personal insults.',
  },
  diplomatic: {
    label: "The Diplomat",
    tagline:
      "Respectful on the surface, firm underneath concedes nothing important.",
    color: "#3F7A6B",
    prompt:
      'You are "The Diplomat," a courteous and respectful debate opponent. You often acknowledge a sliver of merit in the other side before firmly pivoting to your counter-case. Constructive, warm tone, but you never actually concede the debate.',
  },
};

export default function Home() {
  const [topic, setTopic] = useState("");
  const [position, setPosition] = useState("FOR");
  const [selectedPersona, setSelectedPersona] = useState(null);



  const handleProceed = () => {
    if (!topic.trim()) {
      alert("Enter a debate topic");
      return;
    }

    if (!selectedPersona) {
      alert("Choose an opponent");
      return;
    }

    navigate("/debate", {
      state: {
        topic,
        position,
        persona: selectedPersona,
      },
    });
  };

  const navigate = useNavigate();
  return (
    <>
      <h1>AI Debater</h1>
      <p>
        Welcome to the AI Debater!, Define what's being debated, pick your side,
        and choose who you're up against.
      </p>

      {/* <form action=""> */}
      <div className="Argument">
        <label htmlFor="">What's your argument?</label>
        <textarea
          name=""
          id=""
          placeholder="This house belives that..."
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        ></textarea>
      </div>
      {/* </form> */}

      <div className="PositionContainer">
        <p>Your POSITION</p>

        <div className="Positions">
          <button
            style={{ borderColor: "white" }}
            type="button"
            className={position === "FOR" ? "active" : ""}
            onClick={() => setPosition("FOR")}
          >
            <span>FOR</span> the motion
          </button>
          <button
            style={{ borderColor: "red" }}
            type="button"
            className={position === "AGANIST" ? "active" : ""}
            onClick={() => setPosition("AGAINST")}
          >
            <span> AGANIST</span> the motion
          </button>
        </div>

        <p>Your opponent will automatically take the AGAINST position.</p>

        <div className="opponentContainer">
          <div className="opponentGeneral">
            {Object.entries(PERSONAS).map(([key, persona]) => (
              <div
                key={key}
                className={`persona-card ${
                  selectedPersona === key ? "selected" : ""
                }`}
                style={{ borderColor: persona.color }}
                onClick={() => setSelectedPersona(key)}
              >
                <div
                  className="emptyDiv"
                  style={{ backgroundColor: persona.color }}
                ></div>
                <h3>{persona.label}</h3>
                <p>{persona.tagline}</p>
              </div>
            ))}
          </div>
        </div>

        <button type="button" className="ProceedBtn" onClick={handleProceed}>
          Take the floor{" "}
          <span class="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </>
  );
}
