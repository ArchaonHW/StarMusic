export interface Video {
  id: number;
  title: string;
  category: string;
  cover: string;
  description: string;
  duration: string;
  views: number;
  tags: string[];
  hot: boolean;
  videoUrl: string | null;
  vip: boolean;
  featured: boolean;
  updateNote: string | null;
}

export interface VideoComment {
  id: number;
  videoId: number;
  memberId: number;
  author: string;
  body: string;
  createdAt: string;
}

export interface VideoSection {
  category: string;
  videos: Video[];
}

export interface VideoHome {
  featured: Video[];
  sections: VideoSection[];
  ranking: Video[];
}

export interface Channel {
  id: number;
  name: string;
  frequency: string;
  slogan: string;
  genre: string;
  streamUrl: string;
  live: boolean;
}

export interface Program {
  id: number;
  channelId: number;
  title: string;
  dj: string;
  timeSlot: string;
  category: string;
  description: string;
}

export interface Article {
  id: number;
  title: string;
  category: string;
  summary: string;
  content: string;
  source: string;
  author: string;
  imageUrl: string;
  imageUrls: string[];
  backgroundImageUrl?: string;
  publishedAt: string;
  breaking: boolean;
}

export interface Magazine {
  id: number;
  title: string;
  issueNo: string;
  cover: string;
  publishDate: string;
  price: number;
  category: string;
  coverStory: string;
  highlights: string[];
  latest: boolean;
  readUrl?: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
  stock: number;
  description: string;
  buyUrl?: string;
}

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

export interface Order {
  id: number;
  items: CartItem[];
  total: number;
  createdAt: string;
}

export interface Member {
  id: number;
  username: string;
  nickname: string;
  email: string;
  role: 'MEMBER' | 'ADMIN';
  level: string;
  balance: number;
  createdAt: string;
}

export interface VideoUpload {
  id: number;
  title: string;
  category: string;
  description: string;
  originalFilename: string;
  uploader: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'TAKEN_DOWN';
  reviewNote: string;
  createdAt: string;
  reviewedAt: string | null;
}

export interface AccountTransaction {
  id: number;
  type: 'TOPUP' | 'CONSUME' | 'REFUND' | 'ADJUST';
  amount: number;
  balanceAfter: number;
  note: string;
  operator: string;
  createdAt: string;
}

export interface LoginResponse {
  token: string;
  member: Member;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface Post {
  id: number;
  type: 'VIDEO' | 'AUDIO' | 'IMAGE' | 'ARTICLE';
  title: string;
  category: string;
  body: string;
  mediaUrl: string | null;
  originalFilename: string;
  author: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'TAKEN_DOWN';
  reviewNote: string;
  likeCount: number;
  createdAt: string;
  reviewedAt: string | null;
}

export interface WatchHistoryItem {
  video: Video;
  watchedAt: string;
}

export interface PostComment {
  id: number;
  postId: number;
  author: string;
  body: string;
  memberId: number;
  createdAt: string;
}

export interface SearchResult {
  keyword: string;
  total: number;
  videos: Video[];
  news: Article[];
  magazines: Magazine[];
  products: Product[];
  channels: Channel[];
  programs: Program[];
  posts: Post[];
}

export interface Banner {
  id: number;
  title: string;
  imageUrl: string;
  linkUrl: string;
  description: string;
  sortOrder?: number;
  active?: boolean;
}

export type BannerRequest = Omit<Banner, 'id'>;

export interface PostQuery {
  type?: string;
  q?: string;
  category?: string;
  sort?: 'latest' | 'likes';
}
