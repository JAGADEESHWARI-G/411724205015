import { useState } from "react";

function CharacterCounter() {
  const [text, setText] = useState("");

  function handleChange(event) {
    setText(event.target.value);
  }

  return (
    <div>
      <h2>Character Counter</h2>

      <input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={handleChange}
      />

      <h3>No of Characters: {text.length}</h3>

      {text.length > 0 && text.length < 3 && (
        <p style={{ color: "maroon" }}>
          Enter more than 3 characters
        </p>
      )}
    </div>
  );
}

export default CharacterCounter;