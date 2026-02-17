import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, locale = 'ru' } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email обязателен' },
        { status: 400 }
      );
    }

    const requestBody: any = { email };
    requestBody.locale = locale;

    const strapiResponse = await fetch(
      `${process.env.NEXT_PUBLIC_APP_STRAPI_URL}/api/auth/forgot-password`,
      {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      }
    );

    if (!strapiResponse.ok) {
      const errorData = await strapiResponse.text();
      console.error('Strapi forgot-password error:', errorData);
      
      if (strapiResponse.status === 400) {
        return NextResponse.json(
          { error: 'Пользователь с таким email не найден' },
          { status: 400 }
        );
      }
      
      return NextResponse.json(
        { error: 'Произошла ошибка при отправке запроса на восстановление' },
        { status: strapiResponse.status }
      );
    }

    return NextResponse.json({ 
      message: 'Инструкции по восстановлению пароля отправлены на ваш email',
      note: 'В development режиме письмо может не отправляться. Настройте email провайдер в Strapi для production.',
      ok: true 
    });

  } catch (error: any) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Произошла ошибка. Попробуйте позже.' },
      { status: 500 }
    );
  }
}