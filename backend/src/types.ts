export interface ColorChange {
  component: string;
  property: string;
  value: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface EditRequest {
  message: string;
}

export interface EditResponse {
  success: boolean;
  change?: ColorChange;
  aiResponse: string;
  error?: string;
}
