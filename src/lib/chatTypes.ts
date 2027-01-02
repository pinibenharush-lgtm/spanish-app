export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
  // True for the synthetic "start the roleplay" kickoff message sent to the AI when
  // beginning a guided scenario - kept in the history sent to the API (Anthropic
  // requires the conversation to start with a user turn) but never rendered in the UI.
  hidden?: boolean;
}

export type LlmProvider = "anthropic" | "openai";

export interface ChatSettings {
  provider: LlmProvider;
  apiKey: string;
}

export const CHAT_SETTINGS_STORAGE_KEY = "spanish-app:chat-settings:v1";
