// Message type for chat conversations
export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

// Conversation type for storing chat history
export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

// API request/response types
export interface ChatRequest {
  message: string;
  conversationId: string;
}

export interface ChatResponse {
  message: Message;
  conversationId: string;
}
