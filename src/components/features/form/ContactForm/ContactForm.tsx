'use client';

import React, { useState } from 'react';
import { Radio, RadioGroup } from '@headlessui/react'

import { Input } from '@/components/ui/form/Input/Input';
import { TextArea } from '@/components/ui/form/TextArea/TextArea';
import { Checkbox } from '@/components/ui/form/Checkbox/Checkbox';
import { SelectCustom } from '@/components/ui/form/SelectCustom/SelectCustom';
import { Button } from '@/components/ui/Button/Button';

import { useTranslations } from 'next-intl';

import { z } from 'zod';

import { styles } from '../ContactForm/ContactForm.styles';


export interface ContactFormProps {
  className?: string;
  title?: string;
  onSubmit?: (data: ContactFormData) => void; 
}

const contactFormSchema = z.object({
  name: z.string()
    .min(2, { message: 'name.min' })
    .max(50, { message: 'name.max' }),
  
  phone: z.string()
    .min(10, { message: 'phone.min' })
    .regex(/^[\d\s\-\+\(\)]+$/, { message: 'phone.invalid' }),
  
  email: z.string()
    .email({ message: 'email.invalid' })
    .optional()
    .or(z.literal('')),
  
  message: z.string()
    .min(10, { message: 'message.min' })
    .max(1000, { message: 'message.max' }),
  
  preferredContactMethod: z.enum(['phone', 'email', 'viber'])
    .refine((value) => ['phone', 'email', 'viber'].includes(value), {
      message: 'preferred_contact_method.invalid',
    }),
  
  agree: z.boolean()
    .refine((value) => value === true, {
      message: 'agree.required',
    }),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export function ContactForm({
  title,
  className,
  onSubmit
  }: ContactFormProps) {

  const slots = styles();
  const t = useTranslations("form");
  const tErrors = useTranslations("form.errors");

   const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    message: '',
    preferredContactMethod: 'phone', // значение по умолчанию
    agree: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormData, boolean>>>({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    field: keyof ContactFormData, 
    value: string | boolean
  ) => {
    // Обновляем данные формы
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Очищаем ошибку для этого поля при вводе
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }

    // Помечаем поле как touched (пользователь взаимодействовал с ним)
    setTouched(prev => ({
      ...prev,
      [field]: true
    }));
  };

  const handleBlur = (field: keyof ContactFormData) => {
    // Помечаем поле как touched
    setTouched(prev => ({
      ...prev,
      [field]: true
    }));

    // Валидируем поле
    validateField(field);
  };
  const validateField = (field: keyof ContactFormData) => {
    try {
      // Создаем схему только для одного поля
      const fieldSchema = contactFormSchema.pick({ [field]: true });
      
      // Парсим значение поля
      fieldSchema.parse({ [field]: formData[field] });
      
      // Если успешно - очищаем ошибку
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
      
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Получаем сообщение об ошибке (используем issues)
        const errorMessage = error.issues[0]?.message || `${field}.invalid`;
        
        // Устанавливаем ошибку с переводом
        setErrors(prev => ({
          ...prev,
          [field]: tErrors(errorMessage)
        }));
      }
      return false;
    }
  };

  const validateForm = (): boolean => {
    try {
      // Пытаемся распарсить все данные формы
      contactFormSchema.parse(formData);
      
      // Если успешно - очищаем все ошибки
      setErrors({});
      return true;
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Создаем объект с ошибками
        const newErrors: Record<string, string> = {};
        
        // Проходим по всем ошибкам Zod
        error.issues.forEach((err) => {
          const field = err.path[0] as keyof ContactFormData;
          const errorKey = err.message;
          
          // Преобразуем ключ ошибки и добавляем перевод
          newErrors[field] = tErrors(errorKey);
        });
        
        // Устанавливаем все ошибки
        setErrors(newErrors);
        
        // Помечаем все поля как touched, чтобы показать ошибки
        const allFields = Object.keys(formData) as Array<keyof ContactFormData>;
        const touchedFields: Record<string, boolean> = {};
        allFields.forEach(field => {
          touchedFields[field] = true;
        });
        setTouched(touchedFields);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('=== НАЧАЛО ОТПРАВКИ ===');
    console.log('Данные формы:', formData);
    
    if (!validateForm()) {
      console.log('⛔ Валидация не прошла, ошибки:', errors);
      alert('Пожалуйста, исправьте ошибки в форме');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      console.log('🔄 Отправляем на /api/contact...');
      
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
      });
      
      console.log('📥 Статус ответа:', response.status, response.statusText);
      
      let result;
      try {
        result = await response.json();
        console.log('📥 JSON ответ:', result);
      } catch (jsonError) {
        console.error('❌ Не удалось распарсить JSON ответ');
        const text = await response.text();
        console.error('📥 Текст ответа:', text.substring(0, 500));
        throw new Error(`Сервер вернул невалидный JSON: ${response.status}`);
      }
      
      if (!response.ok) {
        // Ошибка от сервера (400, 500 и т.д.)
        console.error('❌ Ошибка сервера:', result);
        throw new Error(result.error || `Ошибка ${response.status}: ${response.statusText}`);
      }
      
      // Успех!
      console.log('✅ Успешная отправка!');
      alert(result.message || '✅ Форма успешно отправлена!');
      resetForm();
      
    } catch (error) {
      console.error('❌ Ошибка отправки:', error);
      
      let userMessage = 'Ошибка при отправке формы';
      
      if (error instanceof Error) {
        userMessage = error.message;
        
        // Полезные подсказки для разных ошибок
        if (error.message.includes('500')) {
          userMessage = 'Ошибка на сервере. Пожалуйста, попробуйте позже или свяжитесь с нами другим способом.';
        } else if (error.message.includes('NetworkError')) {
          userMessage = 'Проблема с подключением к интернету. Проверьте соединение.';
        }
      }
      
      alert(`❌ ${userMessage}`);
      
    } finally {
      console.log('=== КОНЕЦ ОТПРАВКИ ===');
      setIsSubmitting(false);
    }
  };

// Функция сброса формы
const resetForm = () => {
  setFormData({
    name: '',
    phone: '',
    email: '',
    message: '',
    preferredContactMethod: 'phone',
    agree: false,
  });
  setErrors({});
  setTouched({});
};

  const communications = [
    { name: 'phone', label: 'phone' },
    { name: 'email', label: 'email' },
    { name: 'viber', label: 'viber' },
  ];

  return (
    <div className={slots.base()}>
      {title && (
        <div className={slots.title()}>{title}</div>
      )}
      
      {/* Добавляем onSubmit к форме */}
      <form className={slots.form()} onSubmit={handleSubmit}>
        <div className={slots.body()}>
          <div className={slots.section()}>
            <div className={slots.col()}>
              <Input 
                label={t('name')}
                placeholder={t('your_name')}
                required={true}
                colorScheme="white"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                onBlur={() => handleBlur('name')}
                error={touched.name ? errors.name : undefined}
              />
              <Input 
                label={t('phone')}
                placeholder={t('your_phone_number')}
                required={true}
                colorScheme="white"
                // Добавляем связь с состоянием
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                onBlur={() => handleBlur('phone')}
                error={touched.phone ? errors.phone : undefined}
              />
              <Input 
                label={t('email')}
                placeholder={t('your_working_email')}
                required={false}
                colorScheme="white"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                error={touched.email ? errors.email : undefined}
              />
            </div>
            <div className={slots.col()}>
              <SelectCustom 
                label={t('interested_in')}
              />
              <div className={slots.radioBlock()}>
                  <div className={slots.radioBlockTitle()}>{t('preferred_contact_method')}</div>
                  
                  {/* Добавляем отображение ошибки */}
                  {errors.preferredContactMethod && touched.preferredContactMethod && (
                    <div className="text-red-500 text-sm mt-1 mb-2">
                      {errors.preferredContactMethod}
                    </div>
                  )}
                  
                  <RadioGroup 
                    value={formData.preferredContactMethod}
                    onChange={(value) => handleInputChange('preferredContactMethod', value)}
                    className={slots.radioList()}
                  >
                    {communications.map((communication) => (
                      <Radio
                        key={communication.name}
                        value={communication.name}
                        className={slots.customRadioItem()}
                      >
                        <div className={slots.customRadio({
                          checked: formData.preferredContactMethod === communication.name
                        })}>
                          {formData.preferredContactMethod === communication.name && (
                            <span className={slots.customRadioIcon()}></span>
                          )}
                        </div>
                        <p>{t(communication.label)}</p>
                      </Radio>
                    ))}
                  </RadioGroup>
                </div>
            </div>
          </div>
          <TextArea 
            label={t('message')}
            placeholder={t('your_message')}
            required={true}
            // Добавляем связь с состоянием
            value={formData.message}
            onChange={(e) => handleInputChange('message', e.target.value)}
            onBlur={() => handleBlur('message')}
            error={touched.message ? errors.message : undefined}
          />

          <Checkbox 
            label={t('agree')}
            required={true}
            checked={formData.agree}
            onChange={(checked) => handleInputChange('agree', checked)}
            error={touched.agree ? errors.agree : undefined}
          />

          {/* Добавляем type="submit" к кнопке и состояние загрузки */}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? t('sending') : t('send_request')}
          </Button>
        </div>
      </form>
    </div>
  );
}
