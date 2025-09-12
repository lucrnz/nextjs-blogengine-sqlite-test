import { BlogPost } from '@/shared/types';

export type BlogPostForEditor = Partial<Pick<BlogPost, 'id'>> & Pick<BlogPost, 'title' | 'content'>;
