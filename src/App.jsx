
import { useState, useEffect } from "react";

import "./App.css";

import Auth from "./components/Auth";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

import { supabase } from "./lib/supabase";

import {
  createConversation,
  getConversations,
  saveMessage,
  getMessages,
  updateConversationTitle,
  deleteConversation,
} from "./services/chatService";

function App() {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);

  const [messages, setMessages] = useState([]);

  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);

  const [editingChatId, setEditingChatId] = useState(null);
  const [newChatTitle, setNewChatTitle] = useState("");

  // 1. Check login session
  useEffect(() => {
    async function checkSession() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error(error.message);
      }

      setUser(data?.session?.user ?? null);
      setCheckingSession(false);
    }

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // 2. Load previous conversations
  useEffect(() => {
    if (!user?.id) return;

    async function loadConversations() {
      try {
        const data = await getConversations(user.id);

        setConversations(data);

        if (data.length > 0) {
          await openConversation(data[0].id);
        } else {
          setActiveConversationId(null);
          setMessages([]);
        }
      } catch (error) {
        console.error("Loading conversations failed:", error.message);
      }
    }

    loadConversations();
  }, [user?.id]);

  // 3. Open existing conversation
  async function openConversation(conversationId) {
    try {
      setLoadingMessages(true);
      setActiveConversationId(conversationId);

      const data = await getMessages(conversationId);

      setMessages(data);
    } catch (error) {
      console.error("Loading messages failed:", error.message);
      alert("Unable to load messages.");
    } finally {
      setLoadingMessages(false);
    }
  }

  // 4. Create new conversation
  async function handleNewChat() {
    try {
      const newConversation = await createConversation(user.id);

      setConversations((previous) => [
        newConversation,
        ...previous,
      ]);

      setActiveConversationId(newConversation.id);
      setMessages([]);
    } catch (error) {
      console.error("New chat failed:", error.message);
      alert("Unable to create new chat.");
    }
  }

  // 5. Delete conversation
  async function handleDeleteChat(conversationId) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this chat?"
    );

    if (!confirmDelete) return;

    try {
      await deleteConversation(conversationId);

      setConversations((previous) =>
        previous.filter((chat) => chat.id !== conversationId)
      );

      if (activeConversationId === conversationId) {
        setActiveConversationId(null);
        setMessages([]);
      }

      console.log("Conversation deleted successfully!");
    } catch (error) {
      console.error("Delete chat failed:", error.message);
      alert("Unable to delete chat.");
    }
  }

  // 6. Edit conversation title
  async function handleEditChat(conversationId) {
    if (!newChatTitle.trim()) {
      alert("Please enter a chat title.");
      return;
    }

    try {
      await updateConversationTitle(
        conversationId,
        newChatTitle.trim()
      );

      setConversations((previous) =>
        previous.map((chat) =>
          chat.id === conversationId
            ? { ...chat, title: newChatTitle.trim() }
            : chat
        )
      );

      setEditingChatId(null);
      setNewChatTitle("");
    } catch (error) {
      console.error("Edit title failed:", error.message);
      alert("Unable to update chat title.");
    }
  }

  // 7. Send message and get AI response
  async function handleSend(message) {
    if (!message.trim() || sending) return;

    setSending(true);

    try {
      let conversationId = activeConversationId;
      let isNewConversation = false;

      if (!conversationId) {
        const newConversation = await createConversation(user.id);

        conversationId = newConversation.id;
        isNewConversation = true;

        setActiveConversationId(conversationId);

        setConversations((previous) => [
          newConversation,
          ...previous,
        ]);
      }

      const isFirstMessage =
        isNewConversation || messages.length === 0;

      const savedUserMessage = await saveMessage(
        conversationId,
        "user",
        message.trim()
      );

      setMessages((previous) => [
        ...previous,
        savedUserMessage,
      ]);

      if (isFirstMessage) {
        const newTitle = message.trim().slice(0, 30);

        await updateConversationTitle(
          conversationId,
          newTitle
        );
      }

      const response = await fetch(
        "http://localhost:5000/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: message.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI response failed.");
      }

      const savedAIMessage = await saveMessage(
        conversationId,
        "assistant",
        data.reply
      );

      setMessages((previous) => [
        ...previous,
        savedAIMessage,
      ]);

      const updatedConversations = await getConversations(user.id);

      setConversations(updatedConversations);

      console.log("AI response saved successfully!");
    } catch (error) {
      console.error("Sending message failed:", error.message);
      alert("Something went wrong: " + error.message);
    } finally {
      setSending(false);
    }
  }

  // 8. Logout
  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    setUser(null);
    setConversations([]);
    setMessages([]);
    setActiveConversationId(null);
  }

  // Loading screen
  if (checkingSession) {
    return (
      <div className="auth-page">
        <h2>Loading Nexus AI...</h2>
      </div>
    );
  }

  // Login / Signup
  if (!user) {
    return <Auth onAuthSuccess={setUser} />;
  }

  // Main Dashboard
  return (
    <div className="app">

      <Sidebar
        user={user}
        conversations={conversations}
        activeConversationId={activeConversationId}
        editingChatId={editingChatId}
        newChatTitle={newChatTitle}
        onNewChat={handleNewChat}
        onOpenChat={openConversation}
        onEditStart={(conversation) => {
          setEditingChatId(conversation.id);
          setNewChatTitle(conversation.title);
        }}
        onEditChange={setNewChatTitle}
        onEditSave={handleEditChat}
        onDeleteChat={handleDeleteChat}
        onLogout={handleLogout}
      />

      <main className="chat-area">

        <Header />

        <ChatWindow
          messages={messages}
          loading={loadingMessages || sending}
          onSuggestionClick={handleSend}
        />

        <div className="input-area">
          <ChatInput
            onSend={handleSend}
            disabled={sending || loadingMessages}
          />
        </div>

        <p className="footer">
          Nexus AI can make mistakes. Verify important information.
        </p>

      </main>
    </div>
  );
}

export default App;
