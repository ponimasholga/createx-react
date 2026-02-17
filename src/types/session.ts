export interface CartSessionData {
  sessionId: string;      // 64 hex chars (crypto.randomBytes(32))
  cartId?: string;        // ID корзины в Strapi (если есть)
  userId?: string;        // ID пользователя (если авторизован)
  createdAt: string;      // ISO timestamp
  expiresAt: string;      // ISO timestamp (30 дней)
  ipAddress?: string;     // Для аудита
  userAgent?: string;     // Для аудита
}

export interface CartSessionCookie {
  hash: string;           // SHA256(sessionId + secret)
  data: string;           // Encrypted CartSessionData
}