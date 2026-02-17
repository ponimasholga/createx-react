// app/api/contact/route.ts
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Проверяем наличие необходимых переменных окружения
const requiredEnvVars = ['EMAIL_HOST', 'EMAIL_USER', 'EMAIL_PASS', 'EMAIL_TO'];
const missingEnvVars = requiredEnvVars.filter(varName => !process.env[varName]);

export async function POST(request: Request) {
  try {
    const formData = await request.json();
    
    console.log('📨 === ПОЛУЧЕНЫ ДАННЫЕ ФОРМЫ ===');
    console.log('Имя:', formData.name);
    console.log('Телефон:', formData.phone);
    console.log('Email:', formData.email || 'не указан');
    console.log('Способ связи:', formData.preferredContactMethod);
    console.log('Сообщение:', formData.message);
    console.log('==============================');
    
    // Если нет настроек email, работаем в тестовом режиме
    if (missingEnvVars.length > 0) {
      console.warn('⚠️ Отсутствуют переменные окружения для email:', missingEnvVars);
      console.warn('Работаем в тестовом режиме');
      
      // Имитируем задержку
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      return NextResponse.json({
        success: true,
        message: '✅ Форма успешно отправлена (тестовый режим)',
        testMode: true,
        note: 'Для реальной отправки настройте переменные окружения',
        receivedData: formData
      });
    }
    
    // Настраиваем transporter для отправки email
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    
    // Проверяем подключение к SMTP
    try {
      await transporter.verify();
      console.log('✅ SMTP сервер готов принимать письма');
    } catch (error) {
      console.error('❌ Ошибка подключения к SMTP:', error);
      throw new Error('Ошибка настройки почтового сервера');
    }
    
    // Определяем email получателя
    const recipientEmail = process.env.EMAIL_TO;
    console.log(`📧 Отправляем письмо на: ${recipientEmail}`);
    
    // Отправляем письмо
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || `"Форма сайта" <${process.env.EMAIL_USER}>`,
      to: recipientEmail,
      subject: `Новая заявка от ${formData.name} - ${new Date().toLocaleDateString('ru-RU')}`,
      text: `
        Новая заявка с сайта
        
        Имя: ${formData.name}
        Телефон: ${formData.phone}
        Email: ${formData.email || 'не указан'}
        Предпочитаемый способ связи: ${formData.preferredContactMethod}
        
        Сообщение:
        ${formData.message}
        
        Дата: ${new Date().toLocaleString('ru-RU')}
      `,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Новая заявка с сайта</h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Имя:</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${formData.name}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Телефон:</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${formData.phone}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Email:</td>
              <td style="padding: 10px; border: 1px solid #ddd;">${formData.email || 'не указан'}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Способ связи:</td>
              <td style="padding: 10px; border: 1px solid #ddd;">
                ${formData.preferredContactMethod === 'phone' ? '📞 Телефон' : 
                  formData.preferredContactMethod === 'email' ? '📧 Email' : '💜 Viber'}
              </td>
            </tr>
            <tr>
              <td colspan="2" style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">Сообщение:</td>
            </tr>
            <tr>
              <td colspan="2" style="padding: 15px; border: 1px solid #ddd; background: #f9f9f9;">
                ${formData.message.replace(/\n/g, '<br>')}
              </td>
            </tr>
          </table>
          
          <p style="margin-top: 20px; color: #666; font-size: 12px;">
            Дата отправки: ${new Date().toLocaleString('ru-RU')}<br>
            Это письмо отправлено автоматически с формы обратной связи
          </p>
        </div>
      `,
    });
    
    console.log('✅ Письмо отправлено. ID:', info.messageId);
    
    return NextResponse.json({
      success: true,
      message: '✅ Форма успешно отправлена! Мы свяжемся с вами в ближайшее время.',
      messageId: info.messageId,
      recipient: recipientEmail
    });
    
  } catch (error) {
    console.error('❌ Ошибка при обработке формы:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Ошибка при отправке формы',
      details: error instanceof Error ? error.message : 'Неизвестная ошибка',
      note: 'Проверьте настройки почтового сервера в .env.local'
    }, { status: 500 });
  }
}

// GET endpoint для проверки
export async function GET() {
  const isConfigured = missingEnvVars.length === 0;
  
  return NextResponse.json({
    status: isConfigured ? 'configured' : 'test_mode',
    message: isConfigured ? 'Email отправка настроена' : 'Работает в тестовом режиме',
    missingEnvVars: missingEnvVars.length > 0 ? missingEnvVars : undefined,
    recipient: process.env.EMAIL_TO || 'не указан',
    note: 'Для настройки добавьте переменные в .env.local'
  });
}