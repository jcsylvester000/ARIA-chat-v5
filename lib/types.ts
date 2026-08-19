export type Role = "user" | "assistant";

export type Message = {
  id: number | string;
  role: Role;
  content: string;
  created_at?: string;
};

export type Conversation = {
  id: number;
  title: string;
  created_at?: string;
  updated_at?: string;
};

export type User = {
  id: number;
  email: string;
};
