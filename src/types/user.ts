export interface StrapiUser {
  id: number;
  username: string;
  email: string;
  provider: string;
  confirmed: boolean;
  blocked: boolean;
  subscribed_to_promotions?: boolean;
  subscribed_to_new_products?: boolean;
  subscribed_to_order_notifications?: boolean;
  avatar?: {
    id: number;
    url: string;
  };
  bio?: string;
  website?: string;
  isBanned: boolean;
  banReason?: string;
  banExpiresAt?: Date;
  commentsCount: number;
  lastCommentAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  displayName: string;
  role: string;
  avatar?: {
    url: string;
  };
}

export interface StrapiAuthResponse {
  jwt: string;
  user: StrapiUser;
}

export interface StrapiError {
  data: null;
  error: {
    status: number;
    name: string;
    message: string;
    details: any;
  };
}