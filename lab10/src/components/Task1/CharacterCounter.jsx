import { useState, useRef } from "react";

function CharacterCounter() {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  const remaining = 200 - text.length;

  function clearText() {
    setText("");
    inputRef.current.focus();
  }

  return (
    <div className="card counter-card character-card">
      <div className="card-heading">
        <div>
          <p>Text utility</p>
          <h2>Character Counter</h2>
        </div>
      </div>

      <textarea
        ref={inputRef}
        value={text}
        maxLength={200}
        rows={5}
        placeholder="Enter your text here..."
        onChange={e => setText(e.target.value)}
      />

      <div className="character-progress" aria-hidden="true">
        <span style={{ width: `${(text.length / 200) * 100}%` }} />
      </div>
      <div className={`character-meta ${remaining < 20 ? "warning" : ""}`}>
        <span>{text.length} typed</span>
        <span>{remaining} remaining</span>
      </div>
      <div className="character-actions">
        <button className="secondary" onClick={clearText}>Clear text</button>
      </div>
    </div>
  );
}

export default CharacterCounter;
