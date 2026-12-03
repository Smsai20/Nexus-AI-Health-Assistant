
import {
  Plus,
  MessageSquare,
  Sparkles,
  LogOut,
  Trash2,
  Pencil,
} from "lucide-react";

import "./Sidebar.css";

function Sidebar({
  user,
  conversations,
  activeConversationId,
  editingChatId,
  newChatTitle,
  onNewChat,
  onOpenChat,
  onEditStart,
  onEditChange,
  onEditSave,
  onDeleteChat,
  onLogout,
}) {
  return (
    <aside className="sidebar">

      {/* Logo */}
      <div className="sidebar-logo">
        <Sparkles size={25} />
        <h2>Nexus AI</h2>
      </div>

      {/* New Chat */}
      <button className="new-chat" onClick={onNewChat}>
        <Plus size={19} />
        <span>New Chat</span>
      </button>

      {/* Chat History */}
      <p className="history-title">YOUR CHATS</p>

      <div className="conversation-list">

        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            className={`history-item ${
              activeConversationId === conversation.id
                ? "active"
                : ""
            }`}
          >

            <div
              className="history-chat"
              onClick={() => {
                if (editingChatId !== conversation.id) {
                  onOpenChat(conversation.id);
                }
              }}
            >
              <MessageSquare size={17} />

              {editingChatId === conversation.id ? (
                <input
                  type="text"
                  value={newChatTitle}
                  onChange={(e) => onEditChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      onEditSave(conversation.id);
                    }
                  }}
                  autoFocus
                />
              ) : (
                <span>{conversation.title}</span>
              )}
            </div>

            {/* Edit / Save */}
            {editingChatId === conversation.id ? (
              <button
                onClick={() => onEditSave(conversation.id)}
                title="Save Title"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => onEditStart(conversation)}
                title="Edit Chat"
              >
                <Pencil size={16} />
              </button>
            )}

            {/* Delete */}
            <button
              className="delete-chat-btn"
              onClick={() => onDeleteChat(conversation.id)}
              title="Delete Chat"
            >
              <Trash2 size={16} />
            </button>

          </div>
        ))}

        {conversations.length === 0 && (
          <p className="empty-history">
            No conversations yet
          </p>
        )}

      </div>

      {/* User Profile */}
      <div className="profile">

        <div className="profile-info">
          <p>
            {user?.user_metadata?.full_name || "My Profile"}
          </p>

          <small>{user?.email}</small>
        </div>

        <button
          className="logout-btn"
          onClick={onLogout}
          title="Logout"
        >
          <LogOut size={19} />
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
