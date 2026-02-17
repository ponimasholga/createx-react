import { NextResponse } from 'next/server';
import { randomBytes } from 'crypto';
import nodemailer from 'nodemailer';

const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

function generateConfirmationToken(): string {
  return randomBytes(32).toString('hex');
}

async function sendConfirmationEmail(email: string, name: string, token: string) {
  // Проверяем, настроен ли email
  const EMAIL_CONFIGURED = 
    process.env.EMAIL_HOST && 
    process.env.EMAIL_USER && 
    process.env.EMAIL_PASS;
  
  if (!EMAIL_CONFIGURED) {
    console.log('⚠️ Email не настроен. Тестовый режим.');
    
    // В тестовом режиме показываем ссылку в консоли
    const confirmUrl = `${SITE_URL}/api/confirm?token=${token}`;
    console.log('📧 ТЕСТОВАЯ ссылка подтверждения:', confirmUrl);
    
    // Имитируем отправку
    await new Promise(resolve => setTimeout(resolve, 300));
    return { testMode: true, url: confirmUrl };
  }
  
  try {
    // Настраиваем transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    
    // Проверяем подключение
    await transporter.verify();
    console.log('✅ SMTP подключение успешно');
    
    // Создаем ссылку подтверждения
    const confirmUrl = `${SITE_URL}/api/confirm?token=${token}`;
    
    // Отправляем письмо
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || `"Рассылка" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Подтвердите подписку на рассылку',
      text: `
Здравствуйте, ${name}!

Почти готово! Подтвердите подписку на нашу рассылку.

Нажмите на ссылку ниже для подтверждения:
${confirmUrl}

Если вы не подписывались на рассылку, просто проигнорируйте это письмо.

С уважением,
Команда сайта

Ссылка действительна 24 часа.
      `,
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(to right, #4f46e5, #7c3aed); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
    <h1 style="color: white; margin: 0;">Подтвердите подписку</h1>
  </div>
  
  <div style="background: white; padding: 30px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 10px 10px;">
    <h2 style="color: #111827; margin-top: 0;">Здравствуйте, ${name}!</h2>
    
    <p style="font-size: 16px;">
      Спасибо за интерес к нашей рассылке! Остался последний шаг.
    </p>
    
    <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 25px 0; text-align: center;">
      <p style="margin: 0 0 15px 0; color: #6b7280;">Нажмите на кнопку ниже, чтобы подтвердить подписку:</p>
      
      <a href="${confirmUrl}" 
         style="display: inline-block; background: #4f46e5; color: white; padding: 12px 30px; 
                text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
        Подтвердить подписку
      </a>
      
      <p style="margin: 15px 0 0 0; font-size: 14px; color: #6b7280;">
        Или скопируйте ссылку:<br>
        <span style="word-break: break-all; color: #4f46e5;">${confirmUrl}</span>
      </p>
    </div>
    
    <p style="color: #6b7280; font-size: 14px;">
      Если вы не подписывались на рассылку, просто проигнорируйте это письмо.
    </p>
    
    <div style="border-top: 1px solid #e5e7eb; margin-top: 30px; padding-top: 20px; font-size: 12px; color: #9ca3af;">
      <p style="margin: 0;">
        Это письмо отправлено автоматически. Пожалуйста, не отвечайте на него.<br>
        Ссылка действительна в течение 24 часов.
      </p>
    </div>
  </div>
</body>
</html>
      `,
    });
    
    console.log('✅ Письмо подтверждения отправлено:', info.messageId);
    return { success: true, messageId: info.messageId };
    
  } catch (error: any) {
    console.error('❌ Ошибка отправки email:', error);
    throw new Error(`Не удалось отправить письмо: ${error.message}`);
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.json();
    
    console.log('📧 === ПОЛУЧЕНЫ ДАННЫЕ ПОДПИСКИ ===');
    console.log('Имя:', formData.name);
    console.log('Email:', formData.email);
    console.log('===============================');

    // Валидация
    if (!formData.email || !formData.email.trim()) {
      return NextResponse.json(
        { success: false, error: 'Email обязателен для заполнения' },
        { status: 400 }
      );
    }

    if (!formData.name || !formData.name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Имя обязательно для заполнения' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return NextResponse.json(
        { success: false, error: 'Некорректный формат Email' },
        { status: 400 }
      );
    }

    const normalizedEmail = formData.email.toLowerCase().trim();
    const normalizedName = formData.name.trim();

    console.log('📦 Сохраняем в Strapi...', normalizedEmail, normalizedName);

    const confirmationToken = generateConfirmationToken();
    console.log('🔑 Сгенерирован токен:', confirmationToken);

    try {
      const checkResponse = await fetch(
        `${STRAPI_URL}/api/newsletters?filters[email][$eq]=${normalizedEmail}`
      );

      const checkData = await checkResponse.json();

        if (checkData.data && checkData.data.length > 0) {
        const existing = checkData.data[0];

        if (existing.attributes.confirmed) {
          return NextResponse.json({
            success: false,
            error: 'Этот email уже подписан и подтвержден',
            alreadySubscribed: true
          }, { status: 400 });
        }
        
        console.log('⚠️ Email уже есть, но не подтвержден. Обновляем токен...');
      }
    } catch (checkError) {
      console.error('Ошибка проверки:', checkError);
    }

    console.log('📦 Сохраняем в Strapi...');

    try {
      const strapiResponse = await fetch(`${STRAPI_URL}/api/newsletters`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: normalizedEmail,
          name: normalizedName,
          subscribed: true,
          subscribedAt: new Date().toISOString(),
          confirmed: false,
          confirmationToken: confirmationToken,
          confirmedAt: null
        }),
      });

      const strapiData = await strapiResponse.json();

      if (!strapiResponse.ok) {
        console.error('❌ Ошибка Strapi:', strapiData);
        
        if (strapiData.error?.message?.includes('already exists') || 
            strapiResponse.status === 400) {
          console.log('🔄 Email существует, обновляем токен...');
          
          const findResponse = await fetch(
            `${STRAPI_URL}/api/newsletters?filters[email][$eq]=${normalizedEmail}`
          );
          const findData = await findResponse.json();
          
          if (findData.data && findData.data.length > 0) {
            const id = findData.data[0].id;
            const updateResponse = await fetch(
              `${STRAPI_URL}/api/newsletters/${id}`,
              {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  data: {
                    confirmationToken: confirmationToken,
                    subscribedAt: new Date().toISOString()
                  }
                })
              }
            );
            
            if (!updateResponse.ok) {
              throw new Error('Не удалось обновить запись');
            }
            console.log('✅ Токен обновлен');
          }
        } else {
          throw new Error(`Strapi error: ${JSON.stringify(strapiData)}`);
        }
      } else {
        console.log('✅ Данные сохранены в Strapi');
      }

    } catch (strapiError: any) {
      console.error('❌ Ошибка при сохранении в Strapi:', strapiError);
      return NextResponse.json({
        success: false,
        error: 'Ошибка при сохранении данных'
      }, { status: 500 });
    }

    console.log('📤 Отправляем письмо с подтверждением...');
    try {
      await sendConfirmationEmail(normalizedEmail, normalizedName, confirmationToken);
      console.log('✅ Письмо отправлено (заглушка)');
    } catch (emailError) {
      console.error('❌ Ошибка отправки email:', emailError);
    }

    return NextResponse.json({
      success: true,
      message: 'Почти готово! Проверьте вашу почту и подтвердите подписку.',
      needsConfirmation: true, // Флаг, что нужно подтверждение
      data: {
        name: normalizedName,
        email: normalizedEmail,
        savedToStrapi: true,
        confirmationSent: true,
        timestamp: new Date().toISOString()
      }
    });

  } catch(error: any) {
    console.error('❌ [API] Ошибка:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Произошла ошибка при отправке формы',
      details: error.message || 'Unknown error'
    }, { status: 500 });
  }
}

