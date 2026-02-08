"use client";

import { create } from "zustand";
import { Conversation, Message } from "@/types";

interface ConversationStore {
  conversations: Conversation[];
  currentConversationId: string | null;

  // Actions
  createConversation: () => void;
  deleteConversation: (id: string) => void;
  selectConversation: (id: string) => void;
  addMessage: (conversationId: string, message: Message) => void;
  getCurrentConversation: () => Conversation | undefined;
  renameConversation: (id: string, title: string) => void;
  loadConversationsFromStorage: () => void;
  saveConversationsToStorage: () => void;
}

export const useConversationStore = create<ConversationStore>((set, get) => ({
  conversations: [],
  currentConversationId: null,

  createConversation: () => {
    const id = Date.now().toString();
    const newConversation: Conversation = {
      id,
      title: "New Chat",
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    set((state) => ({
      conversations: [newConversation, ...state.conversations],
      currentConversationId: id,
    }));

    // Auto-save to localStorage
    setTimeout(() => get().saveConversationsToStorage(), 0);
  },

  deleteConversation: (id: string) => {
    set((state) => {
      const updatedConversations = state.conversations.filter(
        (c) => c.id !== id,
      );
      const newCurrentId =
        state.currentConversationId === id
          ? updatedConversations[0]?.id || null
          : state.currentConversationId;

      return {
        conversations: updatedConversations,
        currentConversationId: newCurrentId,
      };
    });

    setTimeout(() => get().saveConversationsToStorage(), 0);
  },

  selectConversation: (id: string) => {
    set({ currentConversationId: id });
  },

  addMessage: (conversationId: string, message: Message) => {
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: [...conv.messages, message],
              updatedAt: new Date(),
            }
          : conv,
      ),
    }));

    setTimeout(() => get().saveConversationsToStorage(), 0);
  },

  getCurrentConversation: () => {
    const state = get();
    return state.conversations.find(
      (c) => c.id === state.currentConversationId,
    );
  },

  renameConversation: (id: string, title: string) => {
    set((state) => ({
      conversations: state.conversations.map((conv) =>
        conv.id === id ? { ...conv, title, updatedAt: new Date() } : conv,
      ),
    }));

    setTimeout(() => get().saveConversationsToStorage(), 0);
  },

  loadConversationsFromStorage: () => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("conversations");
      if (stored) {
        try {
          const data = JSON.parse(stored);
          set({
            conversations: data.conversations,
            currentConversationId: data.currentConversationId,
          });
        } catch (error) {
          console.error("Failed to load conversations from storage:", error);
        }
      }
    }
  },

  saveConversationsToStorage: () => {
    if (typeof window !== "undefined") {
      const state = get();
      localStorage.setItem(
        "conversations",
        JSON.stringify({
          conversations: state.conversations,
          currentConversationId: state.currentConversationId,
        }),
      );
    }
  },
}));
