import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { strapiService } from './strapi';

export interface SafeUser {
  id: number;
  username: string;
  avatar?: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  jwtToken?: string | null;
}

export async function getJwtToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const jwt = cookieStore.get('jwt')?.value;
    return jwt || null;
  } catch (error) {
    console.error('Error getting JWT token:', error);
    return null;
  }
}

export async function getCurrentUser(): Promise<SafeUser | null> {
  try {
    const jwt = await getJwtToken();
    if (!jwt) return null;


    console.log('getCurrentUser')

    const user = await strapiService.getMe(jwt);
    
    let avatarUrl = undefined;
    if (user.avatar && user.avatar.url) {
      const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL || 'http://localhost:1337';
      avatarUrl = `${strapiUrl}${user.avatar.url}`;
    }

    const safeUser: SafeUser = {
      id: user.id,
      username: user.username,
      email: user.email,
      avatar: avatarUrl,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      jwtToken: jwt,
    };

    console.log('safeUser', safeUser)

    return safeUser;
  } catch (error) {
    console.log('error', error)
    await clearSession();
    return null;
  }
}

export async function requireAuth(): Promise<SafeUser> {
  const user = await getCurrentUser();
  
  if (!user) {
    
    redirect('/login?message=unauthorized');
  }
  
  return user;
}

export async function logout(): Promise<void> {
  try {
    const cookieStore = await cookies();

    cookieStore.delete('jwt');
    
    redirect('/login?message=logged_out');
  } catch (error) {
    console.error('Error during logout:', error);
    redirect('/login');
  }
}

async function clearSession(): Promise<void> {
  try {
    // ИСПРАВЛЕНИЕ: добавляем await перед cookies()
    const cookieStore = await cookies();
    cookieStore.delete('jwt');
  } catch (error) {
    console.error('Error clearing session:', error);
  }
}

export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser();
  return !!user;
}