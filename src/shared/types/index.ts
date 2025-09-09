export type User = {
  id: string;
  email: string;
  url: string;
  createdAt: Date;
  modifiedAt: Date;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  content: string;
  authorId: string;
  createdAt: Date;
  modifiedAt: Date;
  author: User;
};

export type UserWithPosts = {
  user: User;
  posts: BlogPost[];
};

export type CreateUserInput = {
  email: string;
  password: string;
  url: string;
};

export type CreateBlogPostInput = {
  title: string;
  content: string;
  authorId: string;
};

export type UpdateBlogPostInput = {
  title?: string;
  content?: string;
};
