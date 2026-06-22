import React, { useState } from "react";
import "../styles/Debate.css";
import { useLocation } from "react-router-dom";

export default function Debate() {
  const location = useLocation();
  const [userArgument, setUserArgument] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const { topic, position, persona } = location.state || {};

  const sendArgument = async () => {
    if (!userArgument.trim()) return;

    setIsThinking(true);

    try {
      const response = await fetch("http://localhost:5000/api/debate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          position,
          persona,
          argument: userArgument,
        }),
      });

      const data = await response.json();

      console.log(data);

      setAiResponse(data.aiResponse);

      // setUserArgument("");
    } catch (err) {
      console.error(err);
      setAiResponse("Something went wrong...");
    } finally {
      setIsThinking(false);
    }
  };
  return (
    <div className="DebateContainer">
      <div className="headComponent">
        <div className="motion">THE MOTION</div>

        <button>End & get verdict</button>
      </div>

      <h3>{topic}</h3>

      <div className="users">
        <div className="You">● YOU — arguing {position}</div>
        <div className="Persona">● THE {persona} — arguing...</div>
      </div>

      <p>
        <em>Open with your strongest point. The {persona} is waiting.</em>
      </p>
      {/* <div className="AIAnswers">{aiResponse}</div> */}
      <div className="AIAnswers">
        {isThinking ? (
          <p className="thinking">The opponent is thinking...</p>
        ) : (
          aiResponse
        )}
      </div>

      <div className="debatePoints">
        <textarea
          name=""
          id=""
          placeholder="Make your case"
          value={userArgument}
          onChange={(e) => setUserArgument(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault(); // stop newline
              sendArgument();
            }
          }}
        ></textarea>

        {/* <button onClick={sendArgument}>Submit</button> */}
        <button onClick={sendArgument} disabled={isThinking}>
          {isThinking ? "Thinking..." : "Submit"}
        </button>
      </div>
    </div>
  );
}
