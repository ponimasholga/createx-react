import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { CartSessionData } from '@/types/cart'
import crypto from 'crypto';

export interface CartSessionCookie {
  hash: string; 
  data: string;
}

export class CartSessionManager {
  private secretKey: Buffer;
  private algorithm = 'aes-256-gcm';
  
  constructor() {
    const secret = process.env.SESSION_SECRET;
    if (!secret) throw new Error('SESSION_SECRET is not set');
    this.secretKey = crypto.createHash('sha256').update(secret).digest();
  }

  /**
   * Генерация нового Session ID (64 hex chars)
   */
  generateSessionId(): string {
    return crypto.randomBytes(32).toString('hex');
  }

  /**
   * Создание хэша для проверки целостности
   */
  createSessionHash(sessionId: string): string {
    const salt = process.env.SESSION_SALT || 'default-salt';
    return crypto.createHash('sha256')
      .update(sessionId + salt)
      .digest('hex');
  }

  /**
   * Шифрование данных сессии
   */
  private encryptSessionData(data: CartSessionData): string {
    const iv = crypto.randomBytes(12); // 96 bits for GCM
    // Явно указываем тип CipherGCM
    const cipher: crypto.CipherGCM = crypto.createCipheriv(this.algorithm, this.secretKey, iv) as crypto.CipherGCM;
    
    const text = JSON.stringify(data);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag();
    
    // Формат: iv.authTag.encryptedData
    return `${iv.toString('hex')}.${authTag.toString('hex')}.${encrypted}`;
  }

  /**
   * Дешифрование данных сессии
   */
  private decryptSessionData(encryptedData: string): CartSessionData | null {
    try {
      const [ivHex, authTagHex, encryptedHex] = encryptedData.split('.');
      const iv = Buffer.from(ivHex, 'hex');
      const authTag = Buffer.from(authTagHex, 'hex');
      const encrypted = Buffer.from(encryptedHex, 'hex');
      
      // Явно указываем тип DecipherGCM
      const decipher: crypto.DecipherGCM = crypto.createDecipheriv(this.algorithm, this.secretKey, iv) as crypto.DecipherGCM;
      decipher.setAuthTag(authTag);
      
      let decrypted = decipher.update(encrypted);
      decrypted = Buffer.concat([decrypted, decipher.final()]);
      
      return JSON.parse(decrypted.toString('utf8'));
    } catch (error) {
      console.error('Session decryption failed:', error);
      return null;
    }
  }

  /**
   * Получение или создание сессии
   */
  async getOrCreateSession(request?: NextRequest): Promise<{
    session: CartSessionData;
    isNew: boolean;
  }> {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('cart_session');
    
    if (sessionCookie?.value) {
      try {
        const sessionData = this.validateSessionCookie(sessionCookie.value);
        if (sessionData && new Date(sessionData.expiresAt) > new Date()) {
          return { session: sessionData, isNew: false };
        }
      } catch (error) {
        console.warn('Invalid session cookie:', error);
      }
    }

    // 2. Создаем новую сессию
    const sessionId = this.generateSessionId();
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 дней
    
    const sessionData: CartSessionData = {
      sessionId,
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
      ipAddress: request?.headers.get('x-forwarded-for') || 
        request?.headers.get('x-real-ip') || 
        undefined,
      userAgent: request?.headers.get('user-agent') || undefined,
    };

    // 3. Сохраняем в cookie
    await this.saveSessionToCookie(sessionData);
    
    return { session: sessionData, isNew: true };
  }

  /**
   * Валидация и расшифровка cookie
   */
  private validateSessionCookie(cookieValue: string): CartSessionData | null {
    const [hash, encryptedData] = cookieValue.split('|');
    if (!hash || !encryptedData) return null;

    const sessionData = this.decryptSessionData(encryptedData);
    if (!sessionData) return null;

    // Проверяем хэш (timing-safe)
    const expectedHash = this.createSessionHash(sessionData.sessionId);
    const hashValid = crypto.timingSafeEqual(
      Buffer.from(hash, 'hex'),
      Buffer.from(expectedHash, 'hex')
    );

    return hashValid ? sessionData : null;
  }

  /**
   * Сохранение сессии в cookie
   */
  private async saveSessionToCookie(sessionData: CartSessionData): Promise<void> {
    const cookieStore = await cookies();
    const hash = this.createSessionHash(sessionData.sessionId);
    const encryptedData = this.encryptSessionData(sessionData);
    const cookieValue = `${hash}|${encryptedData}`;

    cookieStore.set({
      name: 'cart_session',
      value: cookieValue,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 30 * 24 * 60 * 60, // 30 дней
      domain: process.env.COOKIE_DOMAIN || undefined,
    });
  }

  /**
   * Обновление cartId в сессии
   */
  async updateSessionCartId(cartId: string): Promise<void> {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('cart_session');
    
    if (!sessionCookie?.value) {
      throw new Error('No active session');
    }

    const sessionData = this.validateSessionCookie(sessionCookie.value);
    if (!sessionData) {
      throw new Error('Invalid session');
    }

    sessionData.cartId = cartId;
    await this.saveSessionToCookie(sessionData);
  }

  /**
   * Обновление userId в сессии (при логине)
   */
  async updateSessionUserId(userId: string): Promise<void> {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('cart_session');
    
    if (!sessionCookie?.value) {
      throw new Error('No active session');
    }

    const sessionData = this.validateSessionCookie(sessionCookie.value);
    if (!sessionData) {
      throw new Error('Invalid session');
    }

    sessionData.userId = userId;
    await this.saveSessionToCookie(sessionData);
  }

  /**
   * Удаление сессии (логаут)
   */
  async deleteSession(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete('cart_session');
  }
}

// Синглтон экземпляр
export const cartSessionManager = new CartSessionManager();