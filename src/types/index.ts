// types/index.ts

export type Issue = {
  id: string;
  title: string;
  description: string;
  location: string;
  image?: string;
  status: "pending" | "in-progress" | "resolved";
  createdAt: string;
};

export type Draft = {
  id: string;
  title: string;
  description: string;
  location?: string;
  image?: string;
  savedAt: string;
};

export type Message = {
  id: string;
  text: string;
  sender: "user" | "bot";
};
