"use client";

import { useEffect } from "react";
import { ConversationSidebar } from "@/components/ConversationSidebar";
import { ChatWindow } from "@/components/ChatWindow";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useConversationStore } from "@/store/useConversationStore";

export default function Home() {
  const loadConversationsFromStorage = useConversationStore(
    (state) => state.loadConversationsFromStorage,
  );

  useEffect(() => {
    loadConversationsFromStorage();
  }, [loadConversationsFromStorage]);

  return (
    <div className="flex min-h-screen bg-white dark:bg-slate-950">
      <ConversationSidebar />
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-gray-300 dark:border-gray-700 bg-white dark:bg-slate-900 flex items-center justify-between px-6">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            AI Chat Assistant
          </h1>
          <ThemeToggle />
        </header>
        <ChatWindow />
      </div>
    </div>
  );
}
