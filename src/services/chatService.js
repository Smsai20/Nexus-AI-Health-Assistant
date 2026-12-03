
import { supabase } from "../lib/supabase";

// 1. Create a new conversation
export const createConversation = async (userId) => {
  const { data, error } = await supabase
    .from("conversations")
    .insert([
      {
        user_id: userId,
        title: "New Chat",
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("Conversation creation failed:", error.message);
    throw error;
  }

  return data;
};

// 2. Get all conversations
export const getConversations = async (userId) => {
  const { data, error } = await supabase
    .from("conversations")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Fetching conversations failed:", error.message);
    throw error;
  }

  return data;
};

// 3. Save a message
export const saveMessage = async (conversationId, role, content) => {
  const { data, error } = await supabase
    .from("messages")
    .insert([
      {
        conversation_id: conversationId,
        role: role,
        content: content,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("Message save failed:", error.message);
    throw error;
  }

  return data;
};

// 4. Get previous messages
export const getMessages = async (conversationId) => {
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Fetching messages failed:", error.message);
    throw error;
  }

  return data;
};

// 5. Delete a conversation
export const deleteConversation = async (conversationId) => {
  const { error } = await supabase
    .from("conversations")
    .delete()
    .eq("id", conversationId);

  if (error) {
    console.error("Conversation deletion failed:", error.message);
    throw error;
  }

  return true;
};
// Update conversation title
export const updateConversationTitle = async (conversationId, title) => {
  const { data, error } = await supabase
    .from("conversations")
    .update({ title })
    .eq("id", conversationId)
    .select()
    .single();

  if (error) {
    console.error("Title update failed:", error.message);
    throw error;
  }

  return data;
};