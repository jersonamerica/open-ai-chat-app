"use client";

import { useState, useEffect } from "react";
import { useConversationStore } from "@/store/useConversationStore";
import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { Message } from "@/types";

export function ChatWindow() {
  const {
    getCurrentConversation,
    addMessage,
    currentConversationId,
    createConversation,
  } = useConversationStore();
  const [isLoading, setIsLoading] = useState(false);
  const conversation = getCurrentConversation();

  // Create a default conversation if none exists
  useEffect(() => {
    if (!currentConversationId) {
      createConversation();
    }
  }, [currentConversationId, createConversation]);

  const handleSendMessage = async (content: string) => {
    if (!currentConversationId) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    addMessage(currentConversationId, userMessage);
    setIsLoading(true);

    try {
      // Call the API route
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: content,
          conversationId: currentConversationId,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();
      addMessage(currentConversationId, data.message);
    } catch (error) {
      console.error("Error:", error);
      // Add error message
      const errorMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content:
          "Sorry, I encountered an error. Please check your OpenAI API key and try again.",
        timestamp: new Date(),
      };
      addMessage(currentConversationId, errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-950">
      <MessageList
        messages={conversation?.messages || []}
        isLoading={isLoading}
      />
      <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
}
