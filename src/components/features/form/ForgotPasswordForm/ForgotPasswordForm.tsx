'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z, ZodError } from 'zod';
import { Input } from '@/components/ui/form/Input/Input';
import { Button } from '@/components/ui/Button/Button';
import { FormMode } from '@/types/auth';
import { styles } from './ForgotPasswordForm.styles';

const schema = z.object({
  email: z.string().min(1, "Email обязателен").email("Введите корректный email"),
});

type FormData = {
  email: string;
};

interface ForgotPasswordFormProps {
  onSwitchMode: (mode: FormMode) => void;
}

export function ForgotPasswordForm({ onSwitchMode }: ForgotPasswordFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  
  const slots = styles();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      setFormError(null);
      setIsLoading(true);

      schema.parse(data);
      
      console.log('🔍 Sending password reset request...');
      
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Ошибка при отправке запроса');
      }

      setIsSubmitted(true);

    } catch (err) {

      if (err instanceof ZodError) {
        err.issues.forEach((issue) => {
          if (issue.path.length > 0) {
            const fieldName = issue.path[0] as keyof FormData;
            setError(fieldName, {
              type: "manual",
              message: issue.message,
            });
          }
        });
      } else {
        const errorMessage = err instanceof Error ? err.message : 'Произошла ошибка';
        setFormError(errorMessage);
        console.error('Forgot password error:', err);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className={slots.base()}>
        <div className={slots.successMessage()}>
          <h3 className={slots.successTitle()}>Проверьте вашу почту</h3>
          <p className={slots.successText()}>
            Мы отправили ссылку для восстановления пароля на ваш email. 
            Пожалуйста, проверьте папку "Входящие" или "Спам".
          </p>
          <div className={slots.successActions()}>
            <button 
              type="button" 
              onClick={() => onSwitchMode('login')}
              className={slots.backButton()}
            >
              Вернуться к входу
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={slots.base()}>
      {formError && (
        <div className={slots.messageError()}>
          {formError}
        </div>
      )}

      <form className={slots.form()} onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className={slots.instructions()}>
          <p>Введите email вашего аккаунта, и мы вышлем вам ссылку для восстановления пароля.</p>
        </div>

        <Input
          {...register('email')}
          type="email"
          label="Email"
          placeholder="your@email.com"
          required={true}
          disabled={isLoading}
          error={errors.email?.message}
          colorScheme="white"
        />

        <Button 
          type="submit" 
          disabled={isLoading}
        >
          {isLoading ? 'Отправка...' : 'Отправить ссылку'}
        </Button>
      </form>

        <div className={slots.links()}>
          <button 
            type="button" 
            onClick={() => onSwitchMode('login')}
            className={slots.link()}
          >
            Вернуться к входу
          </button>
        </div>
    </div>
  );
}