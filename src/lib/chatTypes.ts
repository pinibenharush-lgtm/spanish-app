export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export type LlmProvider = "anthropic" | "openai";

export interface ChatSettings {
  provider: LlmProvider;
  apiKey: string;
}

export const CHAT_SETTINGS_STORAGE_KEY = "spanish-app:chat-settings:v1";
