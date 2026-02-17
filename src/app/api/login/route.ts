import { NextRequest, NextResponse } from 'next/server';
import { strapiService } from '@/lib/strapi';

// Добавь этот метод для тестирования в браузере
export async function GET() {
  return NextResponse.json({ 
    message: 'Login API is working!',
    endpoint: '/api/login',
    method: 'GET',
    timestamp: new Date().toISOString()
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const authData = await strapiService.login(email, password);

    const response = NextResponse.json(
      { 
        user: {
          id: authData.user.id,
          email: authData.user.email,
          username: authData.user.username,
        },
        message: 'Login successful'
      },
      { status: 200 }
    );

    response.cookies.set('jwt', authData.jwt, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });
    return response;

  } catch (error: any) {

    let errorMessage = 'Authentication failed';
    let statusCode = 401;

    if (error.message.includes('Invalid identifier or password')) {
      errorMessage = 'Invalid email or password';
    } else if (error.message.includes('Network') || error.message.includes('fetch')) {
      errorMessage = 'Network error. Please try again.';
      statusCode = 503;
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    );
  }
}