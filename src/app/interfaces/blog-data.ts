export interface blogData {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: Author;
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}

interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface categories{
  name : string,
  count : number,
  color : string,
} 

