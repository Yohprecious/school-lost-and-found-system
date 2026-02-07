
export type Page = 'home' | 'browse' | 'report' | 'detail' | 'messages' | 'admin' | 'dashboard' | 'login' | 'success';

export interface User {
  id: string;
  name: string;
  email: string;
  schoolId?: string;
  password?: string;
  avatar?: string;
  role?: 'admin' | 'student';
}

export interface Item {
  id: string;
  name: string;
  type: 'lost' | 'found';
  category: string;
  location: string;
  date: string;
  description: string;
  image: string;
  status: 'pending' | 'active' | 'resolved' | 'flagged';
  submittedBy?: {
    name: string;
    id: string;
    grade: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  itemName: string;
  lastMessage: string;
  time: string;
  image: string;
  unread?: boolean;
  status: 'lost' | 'found';
}
