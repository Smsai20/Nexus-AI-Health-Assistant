
import { Activity, Sparkles } from "lucide-react";
import "./Header.css";

function Header() {
  return (
    <header className="nexus-header">
      <div className="header-title">
        <div className="header-icon">
          <Activity size={20} />
        </div>

        <div>
          <h3>Nexus AI</h3>
          <p>Your Personal Health Assistant</p>
        </div>
      </div>

      <div className="header-status">
        <span className="online-dot"></span>
        <span>AI Assistant Online</span>
        <Sparkles size={17} />
      </div>
    </header>
  );
}

export default Header;
