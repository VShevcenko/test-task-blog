export interface User {
  uid: string;
  email: string;
  displayName?: string;
  createdAt: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  authorId: string;
  authorName: string;
  publishedAt: Date;
  updatedAt: Date;
  featuredImage?: string;
  readTime: number;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface BlogState {
  posts: BlogPost[];
  currentPost: BlogPost | null;
  loading: boolean;
  error: string | null;
}

export interface RootState {
  auth: AuthState;
  blog: BlogState;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  displayName: string;
}

export interface CreatePostData {
  title: string;
  content: string;
  featuredImage?: string;
}
