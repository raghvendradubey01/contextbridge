export type SavedChat = {
  id: string;
  title: string;
  text: string;
  createdAt: number;
  source: string;
};

export type Project = {
  id: string;
  name: string;
  createdAt: number;
  chats: SavedChat[];
};
