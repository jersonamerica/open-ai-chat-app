"use client";

import { useConversationStore } from "@/store/useConversationStore";
import { Plus, Trash2, Edit2 } from "lucide-react";
import { useState } from "react";

export function ConversationSidebar() {
  const {
    conversations,
    currentConversationId,
    createConversation,
    deleteConversation,
    selectConversation,
    renameConversation,
  } = useConversationStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const handleStartEdit = (id: string, title: string) => {
    setEditingId(id);
    setEditTitle(title);
  };

  const handleSaveEdit = (id: string) => {
    if (editTitle.trim()) {
      renameConversation(id, editTitle);
    }
    setEditingId(null);
  };

  return (
    <div className="w-64 bg-white dark:bg-slate-900 border-r border-gray-300 dark:border-gray-700 flex flex-col h-full">
      <div className="p-4 border-b border-gray-300 dark:border-gray-700">
        <button
          onClick={() => createConversation()}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg transition-colors font-medium"
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm">
            No conversations yet
          </div>
        ) : (
          <div className="p-2">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                className={`p-3 mb-2 rounded-lg cursor-pointer transition-colors group flex items-center justify-between ${
                  currentConversationId === conv.id
                    ? "bg-accent text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                <div className="flex-1 min-w-0">
                  {editingId === conv.id ? (
                    <div
                      className="flex gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onBlur={() => handleSaveEdit(conv.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSaveEdit(conv.id);
                          if (e.key === "Escape") setEditingId(null);
                        }}
                        autoFocus
                        className="flex-1 px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded text-sm"
                      />
                    </div>
                  ) : (
                    <div
                      onClick={() => selectConversation(conv.id)}
                      className="truncate text-sm font-medium"
                    >
                      {conv.title}
                    </div>
                  )}
                </div>

                <div className="flex gap-1 ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStartEdit(conv.id, conv.title);
                    }}
                    className="p-1 hover:bg-gray-300 dark:hover:bg-gray-600 rounded"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteConversation(conv.id);
                    }}
                    className="p-1 hover:bg-red-500 hover:text-white rounded"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
