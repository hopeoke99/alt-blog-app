export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  tags: string[];
}

export interface BlogPostsData {
  posts: BlogPost[];
}

export interface TagInfo {
  name: string;
  count: number;
}
