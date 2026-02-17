// app/api/contact/route.ts
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

console.log('🔧 Contact API загружен');

export async function POST(request: Request) {
  try {
    const formData = await request.json();
    
    console.log('📨 === ФОРМА ПОЛУЧЕНА ===');
    console.log('Имя:', formData.name);
    console.log('Телефон:', formData.phone);
    console.log('Email отправителя:', formData.email || 'не указан');
    console.log('Способ связи:', formData.preferredContactMethod);
    console.log('Сообщение:', formData.message);
    console.log('==============================');
    
    // Проверяем есть ли настройки email
    const hasEmailConfig = process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS;
    
    if (!hasEmailConfig) {
      console.log('⚠️ Нет настроек email, работаем в тестовом режиме');
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      return NextResponse.json({
        success: true,
        message: '✅ Форма получена (тестовый режим)',
        testMode: true,
        note: 'Настройте EMAIL_* переменные в .env.local для реальной отправки',
        receivedData: formData
      });
    }
    
    // Пытаемся отправить email
    console.log('📧 Пытаемся отправить email...');
    console.log('SMTP:', process.env.EMAIL_HOST);
    console.log('От:', process.env.EMAIL_USER);
    console.log('Кому:', process.env.EMAIL_TO);
    
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || '465'),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    
    // ОПЦИОНАЛЬНО: проверка SMTP (можно временно закомментировать)
    // try {
    //   await transporter.verify();
    //   console.log('✅ SMTP сервер готов');
    // } catch (error) {
    //   console.error('❌ Ошибка SMTP:', error);
    //   // Не бросаем ошибку, продолжаем в тестовом режиме
    //   console.log('🔄 Переходим в тестовый режим из-за ошибки SMTP');
    // }
    
    // Пытаемся отправить, но ловим ошибки
    try {
      const info = await transporter.sendMail({
        from: process.env.EMAIL_FROM || `"Форма сайта" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO,
        subject: `Новая заявка от ${formData.name}`,
        text: `
          Новая заявка с сайта
          Имя: ${formData.name}
          Телефон: ${formData.phone}
          Email: ${formData.email || 'не указан'}
          Способ связи: ${formData.preferredContactMethod}
          Сообщение: ${formData.message}
          Дата: ${new Date().toLocaleString('ru-RU')}
        `,
        html: `
          <h2>Новая заявка с сайта</h2>
          <p><strong>Имя:</strong> ${formData.name}</p>
          <p><strong>Телефон:</strong> ${formData.phone}</p>
          <p><strong>Email:</strong> ${formData.email || 'не указан'}</p>
          <p><strong>Способ связи:</strong> ${formData.preferredContactMethod}</p>
          <p><strong>Сообщение:</strong></p>
          <p>${formData.message.replace(/\n/g, '<br>')}</p>
          <p><em>Отправлено: ${new Date().toLocaleString('ru-RU')}</em></p>
        `,
      });
      
      console.log('✅ Email отправлен! ID:', info.messageId);
      
      return NextResponse.json({
        success: true,
        message: '✅ Форма успешно отправлена! Мы свяжемся с вами.',
        emailSent: true,
        messageId: info.messageId,
        recipient: process.env.EMAIL_TO
      });
      
    } catch (emailError) {
      console.error('❌ Ошибка отправки email:', emailError);
      
      // Возвращаем успех даже если email не отправился
      // Но сохраняем данные в логах
      return NextResponse.json({
        success: true,
        message: '✅ Форма получена! (email временно не отправляется)',
        emailSent: false,
        emailError: emailError instanceof Error ? emailError.message : 'Unknown',
        note: 'Данные сохранены в логах сервера',
        receivedData: {
          name: formData.name,
          phone: formData.phone,
          timestamp: new Date().toISOString()
        }
      });
    }
    
  } catch (error) {
    console.error('❌ Общая ошибка обработки:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Ошибка обработки формы',
      details: error instanceof Error ? error.message : 'Неизвестная ошибка'
    }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'ready',
    emailConfigured: !!(process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS),
    recipient: process.env.EMAIL_TO,
    note: 'Проверьте .env.local для настройки email'
  });
}