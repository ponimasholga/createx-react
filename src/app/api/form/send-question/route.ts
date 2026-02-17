import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const { name, phone, message } = await request.json();

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: 'Все поля обязательны для заполнения' },
        { status: 400 }
      );
    }
    
    const transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@yourdomain.com',
      to: process.env.ADMIN_EMAIL, // Почта администратора
      subject: 'Новый вопрос с сайта',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: #f8f9fa; padding: 20px; border-radius: 5px; }
              .content { margin: 20px 0; }
              .field { margin-bottom: 15px; }
              .label { font-weight: bold; color: #555; }
              .value { color: #333; }
              .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h2>Новый вопрос с сайта</h2>
                <p>Поступил новый вопрос от посетителя сайта</p>
              </div>
              <div class="content">
                <div class="field">
                  <div class="label">Имя:</div>
                  <div class="value">${name}</div>
                </div>
                <div class="field">
                  <div class="label">Телефон:</div>
                  <div class="value">${phone}</div>
                </div>
                <div class="field">
                  <div class="label">Сообщение:</div>
                  <div class="value">${message}</div>
                </div>
                <div class="field">
                  <div class="label">Дата и время:</div>
                  <div class="value">${new Date().toLocaleString('ru-RU')}</div>
                </div>
              </div>
              <div class="footer">
                <p>Это письмо отправлено автоматически, пожалуйста, не отвечайте на него.</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
        Новый вопрос с сайта
        
        Имя: ${name}
        Телефон: ${phone}
        Сообщение: ${message}
        
        Дата и время: ${new Date().toLocaleString('ru-RU')}
        
        Это письмо отправлено автоматически, пожалуйста, не отвечайте на него.
      `,
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("Message sent:", info.messageId);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Сообщение успешно отправлено',
        messageId: info.messageId 
      },
      { status: 200 }
    );

    
  } catch (error) {
    console.error('Error sending email:', error);
    
    return NextResponse.json(
      { 
        error: 'Произошла ошибка при отправке сообщения',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
