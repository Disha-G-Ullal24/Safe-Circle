import React, { useState } from "react";

function Club() {
  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState("");

  const handleSend = () => {
    if (!msg.trim()) return;
    setMessages([...messages, { text: msg, time: new Date().toLocaleTimeString() }]);
    setMsg("");
  };

  return (
    <div>
      <h2>Women’s Club (Anonymous Chat)</h2>
      <div style={{ border: "1px solid #ccc", height: "200px", overflowY: "scroll", marginBottom: "10px", padding: "5px" }}>
        {messages.map((m, i) => (
          <p key={i}><b>Anonymous:</b> {m.text} <small>({m.time})</small></p>
        ))}
      </div>
      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Type your message..."
      />
      <button onClick={handleSend}>Send</button>
    </div>
  );
}

export default Club;
