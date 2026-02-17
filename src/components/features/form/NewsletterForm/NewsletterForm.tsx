'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/form/Input/Input';
import { Button } from '@/components/ui/Button/Button';
import { useTranslations } from 'next-intl';
import { styles } from './NewsletterForm.styles';

export interface NewsletterFormProps {
  className?: string;
  title?: string;
  onSuccess?: () => void; // Колбэк при успешной отправке
  onCloseModal?: () => void; // Колбэк для закрытия модалки
}

export function NewsletterForm({
  title,
  className,
  onSuccess,
  onCloseModal
}: NewsletterFormProps) {
  const slots = styles();
  const t = useTranslations('form');
  
  // Состояния формы
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  
  // Состояния отправки
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false)

  // Обработчик изменения полей
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Сбрасываем ошибки при изменении
    if (error) setError(null);
  };

  // Валидация формы
  const validateForm = () => {
    if (!formData.name.trim()) {
      setError(t('name_required') || 'Имя обязательно');
      return false;
    }
    
    if (!formData.email.trim()) {
      setError(t('email_required') || 'Email обязателен');
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError(t('invalid_email') || 'Некорректный формат Email');
      return false;
    }
    
    return true;
  };

  // Обработчик отправки формы
// В функции handleSubmit:
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Валидация
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Отправляем данные на API
      const response = await fetch('/api/form/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (!response.ok || !data.success) {
        throw new Error(data.error || data.message || 'Ошибка отправки');
      }
      
      // Успешная отправка
      console.log('✅ Ответ от сервера:', data);
      
      // **Два варианта успеха:**
      
      // 1. Нужно подтверждение по email
      if (data.needsConfirmation) {
        setNeedsConfirmation(true); // Новое состояние
        setSuccess(true);
        console.log('📧 Требуется подтверждение по email');
      } 
      // 2. Подписка сразу подтверждена (старый вариант)
      else {
        setSuccess(true);
        
        // Вызываем колбэк успеха
        if (onSuccess) {
          onSuccess();
        }
        
        // Закрываем модалку через 2 секунды
        if (onCloseModal) {
          setTimeout(() => {
            onCloseModal();
            resetForm();
          }, 2000);
        } else {
          setTimeout(() => {
            resetForm();
          }, 3000);
        }
      }
      
    } catch (err: any) {
      console.error('❌ Ошибка при отправке:', err);
      
      // Обработка "уже подписан"
      if (err.message.includes('уже подписан')) {
        setError('Этот email уже подписан на рассылку');
      } else {
        setError(err.message || 'Произошла ошибка. Попробуйте еще раз.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Функция сброса формы
  const resetForm = () => {
    setFormData({ name: '', email: '' });
    setSuccess(false);
    setNeedsConfirmation(false); // Сбрасываем флаг подтверждения
  };

  // Если успешно отправили
  if (success) {
    return (
      <div className={slots.base()}>
        <div className="text-center py-8">
          <div className="text-green-500 text-4xl mb-4">✓</div>
          <h3 className="text-xl font-semibold mb-2">
            {t('subscription_success') || 'Спасибо за подписку!'}
          </h3>
          <p className="text-gray-600">
            {t('check_email') || 'Проверьте вашу почту для подтверждения'}
          </p>
          {onCloseModal && (
            <p className="text-sm text-gray-500 mt-4">
              {t('modal_close') || 'Модальное окно закроется автоматически...'}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={slots.base()}>
      {title && (
        <div className={slots.title()}>{title}</div>
      )}
      
      <form onSubmit={handleSubmit} className={slots.form()}>
        {/* Поле Имя */}
        <Input
          name="name"
          label={t('name')}
          placeholder={t('your_name')}
          required={true}
          colorScheme="white"
          value={formData.name}
          onChange={handleChange}
          disabled={isLoading}
        />

        {/* Поле Email */}
        <Input
          name="email"
          type="email"
          label={t('email')}
          placeholder={t('your_working_email')}
          required={true}
          colorScheme="white"
          value={formData.email}
          onChange={handleChange}
          disabled={isLoading}
        />

        {/* Сообщение об ошибке */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {/* Кнопка отправки */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t('sending') || 'Отправка...'}
            </span>
          ) : (
            t('send_request')
          )}
        </Button>

        {/* Информационное сообщение */}
        <p className="text-xs text-gray-500 text-center mt-4">
          {t('privacy_policy') || 'Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности'}
        </p>
      </form>
    </div>
  );
}