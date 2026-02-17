import { NextResponse } from 'next/server';

const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');
    
    if (!token) {
      return NextResponse.json(
        { success: false, error: 'Токен отсутствует' },
        { status: 400 }
      );
    }
    
    console.log('🔍 Ищем запись с токеном:', token);
    
    // 1. Ищем запись по токену
    const findResponse = await fetch(
      `${STRAPI_URL}/api/newsletters?filters[confirmationToken][$eq]=${token}`
    );
    
    const findData = await findResponse.json();
    
    if (!findData.data || findData.data.length === 0) {
      console.log('❌ Токен не найден');
      
      // HTML страница с ошибкой
      return new NextResponse(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Ошибка подтверждения</title>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
            .error { color: #dc2626; font-size: 48px; margin-bottom: 20px; }
            .success { color: #059669; font-size: 48px; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="error">❌</div>
          <h1>Неверная или устаревшая ссылка</h1>
          <p>Ссылка подтверждения недействительна или устарела.</p>
          <p><a href="/">Вернуться на главную</a></p>
        </body>
        </html>
      `, {
        headers: { 'Content-Type': 'text/html' },
      });
    }
    
    const record = findData.data[0];
    const { email, name, confirmed } = record.attributes;
    
    // Если уже подтвержден
    if (confirmed) {
      console.log('⚠️ Email уже подтвержден');
      
      return new NextResponse(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Уже подтверждено</title>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
            .success { color: #059669; font-size: 48px; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="success">✓</div>
          <h1>Email уже подтвержден</h1>
          <p>Ваш email <strong>${email}</strong> уже был подтвержден ранее.</p>
          <p><a href="/">Вернуться на главную</a></p>
        </body>
        </html>
      `, {
        headers: { 'Content-Type': 'text/html' },
      });
    }
    
    // 2. Обновляем запись - подтверждаем
    const updateResponse = await fetch(
      `${STRAPI_URL}/api/newsletters/${record.id}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: {
            confirmed: true,
            confirmedAt: new Date().toISOString(),
            confirmationToken: null // Очищаем токен
          }
        })
      }
    );
    
    if (!updateResponse.ok) {
      throw new Error('Ошибка обновления записи');
    }
    
    console.log('✅ Email подтвержден:', email);
    
    // 3. Отправляем приветственное письмо (можно добавить позже)
    // await sendWelcomeEmail(email, name);
    
    // HTML страница успеха
    return new NextResponse(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Подписка подтверждена</title>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { 
            font-family: Arial, sans-serif; 
            text-align: center; 
            padding: 50px; 
            background: linear-gradient(to bottom right, #f0f9ff, #e0f2fe);
            min-height: 100vh;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          }
          .success { 
            color: #059669; 
            font-size: 64px; 
            margin-bottom: 20px;
            animation: bounce 1s;
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          h1 { color: #1f2937; margin-bottom: 20px; }
          .email { 
            background: #f3f4f6; 
            padding: 10px 20px; 
            border-radius: 8px; 
            display: inline-block;
            margin: 10px 0;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="success">🎉</div>
          <h1>Подписка подтверждена!</h1>
          <p>Спасибо, <strong>${name}</strong>!</p>
          <p>Ваш email <span class="email">${email}</span> успешно подтвержден.</p>
          <p>Теперь вы будете получать наши новости и обновления.</p>
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <p><a href="/" style="color: #3b82f6; text-decoration: none; font-weight: bold;">Вернуться на сайт →</a></p>
          </div>
        </div>
      </body>
      </html>
    `, {
      headers: { 'Content-Type': 'text/html' },
    });
    
  } catch (error: any) {
    console.error('❌ Ошибка подтверждения:', error);
    
    return new NextResponse(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Ошибка</title>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
        <h1 style="color: #dc2626;">Произошла ошибка</h1>
        <p>Не удалось подтвердить подписку. Пожалуйста, попробуйте позже.</p>
        <p><a href="/">Вернуться на главную</a></p>
      </body>
      </html>
    `, {
      headers: { 'Content-Type': 'text/html' },
      status: 500
    });
  }
}