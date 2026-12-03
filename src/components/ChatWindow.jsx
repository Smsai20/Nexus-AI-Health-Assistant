
import {
  HeartPulse,
  Apple,
  Dumbbell,
  Brain,
  Activity,
  ArrowRight,
  ShieldCheck,
  Stethoscope,
  Sparkles,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import "./ChatWindow.css";

const healthTopics = [
  {
    title: "Nutrition & Diet",
    subtitle: "Healthy food habits",
    icon: Apple,
    color: "green",
    prompt: "Give me some healthy nutrition and diet tips.",
  },
  {
    title: "Fitness & Exercise",
    subtitle: "Stay active and fit",
    icon: Dumbbell,
    color: "blue",
    prompt: "What are some simple daily exercises?",
  },
  {
    title: "Disease Information",
    subtitle: "Learn about health",
    icon: HeartPulse,
    color: "pink",
    prompt: "Explain common diseases and their prevention.",
  },
  {
    title: "Mental Wellness",
    subtitle: "Care for your mind",
    icon: Brain,
    color: "purple",
    prompt: "How can I improve my mental wellness?",
  },
];

function ChatWindow({ messages, loading, onSuggestionClick }) {
  const showWelcome = messages.length === 0 && !loading;

  return (
    <div className="chat-window">

      {showWelcome && (
        <div className="welcome-screen">

          {/* Hero Section */}
          <section className="health-hero">

            <div className="hero-text">
              <div className="hero-tag">
                <Sparkles size={15} />
                Your wellness companion
              </div>

              <h1>
                Welcome to
                <span>Nexus AI</span>
              </h1>

              <h3>Your Personal Health Assistant</h3>

              <p>
                Your health journey starts here.
                Ask questions, explore wellness tips
                and learn how to live healthier.
              </p>

              <div className="hero-features">
                <span>
                  <ShieldCheck size={16} />
                  Health Education
                </span>

                <span>
                  <HeartPulse size={16} />
                  Wellness Support
                </span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-circle">
                <div className="doctor-icon">
                  <Stethoscope size={76} />
                </div>

                <div className="floating-icon heart-float">
                  <HeartPulse size={28} />
                </div>

                <div className="floating-icon shield-float">
                  <ShieldCheck size={25} />
                </div>

                <div className="floating-icon plus-float">
                  +
                </div>
              </div>
            </div>

          </section>

          {/* Health Topics */}
          <section className="topics-section">

            <div className="topics-heading">
              <div>
                <Activity size={21} />
                <h2>Explore Health Topics</h2>
              </div>

              <p>Choose a topic to get started</p>
            </div>

            <div className="health-topics">
              {healthTopics.map((topic) => {
                const Icon = topic.icon;

                return (
                  <button
                    key={topic.title}
                    className={`topic-card ${topic.color}`}
                    onClick={() =>
                      onSuggestionClick?.(topic.prompt)
                    }
                  >
                    <div className="topic-icon">
                      <Icon size={27} />
                    </div>

                    <div className="topic-info">
                      <strong>{topic.title}</strong>
                      <small>{topic.subtitle}</small>
                    </div>

                    <ArrowRight size={18} />
                  </button>
                );
              })}
            </div>

          </section>

          {/* Health Banner */}
          <div className="health-note">
            <HeartPulse size={23} />

            <span>
              Your health matters. Let's learn and grow
              healthier together.
            </span>

            <Sparkles size={19} />
          </div>

        </div>
      )}

      {/* Chat Messages */}
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`message ${msg.role}`}
        >
          <div className="message-content">

            <strong>
              {msg.role === "user" ? "You" : "Nexus AI"}
            </strong>

            {msg.role === "assistant" ? (
              <div className="markdown-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {msg.content || ""}
                </ReactMarkdown>
              </div>
            ) : (
              <p>{msg.content}</p>
            )}

          </div>
        </div>
      ))}

      {/* Typing Indicator */}
      {loading && (
        <div className="message assistant">
          <div className="message-content">
            <strong>Nexus AI</strong>

            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
              <small>Nexus AI is thinking...</small>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default ChatWindow;
