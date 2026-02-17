import { NextRequest, NextResponse } from 'next/server';
import { strapiService } from '@/lib/strapi';

export async function POST(request: NextRequest) {
 try {
		const { email, username, password } = await request.json();

		if (!email || !username || !password) {
      return NextResponse.json(
        { error: 'Email, username and password are required' },
        { status: 400 }
      );
		}

		const authData = await strapiService.register(email, password, username);

		const response = NextResponse.json(
      { 
        user: {
          id: authData.user.id,
          email: authData.user.email,
          username: authData.user.username,
        },
        message: 'Registration successful'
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
    let errorMessage = 'Registration failed';
    let statusCode = 400;

    if (error.message.includes('Email or Username are already taken')) {
      errorMessage = 'Пользователь с таким email или именем уже существует';
    } else if (error.message.includes('password')) {
      errorMessage = 'Пароль слишком слабый';
    } else if (error.message.includes('email')) {
      errorMessage = 'Некорректный email';
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    );
 	}
}