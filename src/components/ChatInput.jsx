
import { useState } from "react";
import { Send } from "lucide-react";
import "./ChatInput.css";

function ChatInput({ onSend, disabled }) {
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!message.trim() || disabled) return;

    onSend(message.trim());
    setMessage("");
  }

  return (
    <form className="chat-input-area" onSubmit={handleSubmit}>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Message Nexus AI..."
        disabled={disabled}
      />

      <button
        type="submit"
        disabled={disabled || !message.trim()}
      >
        <Send size={19} />
      </button>
    </form>
  );
}

export default ChatInput;
