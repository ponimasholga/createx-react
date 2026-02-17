'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z, ZodError } from 'zod';
import { Input } from '@/components/ui/form/Input/Input';
import { Button } from '@/components/ui/Button/Button';
import { useTranslations } from 'next-intl';
import { styles } from '../RegisterForm/RegisterForm.styles';
import { FormMode } from '@/types/auth';

const schema = z.object({
  email: z.string().min(1, "Email обязателен").email("Введите корректный email"),
  username: z.string()
    .min(2, "Имя пользователя должно содержать минимум 2 символа")
    .max(20, "Имя пользователя не должно превышать 20 символов"),
  password: z.string()
    .min(6, "Пароль должен содержать минимум 6 символов")
    .regex(/[A-Z]/, "Пароль должен содержать хотя бы одну заглавную букву")
    .regex(/[0-9]/, "Пароль должен содержать хотя бы одну цифру"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Пароли не совпадают",
  path: ["confirmPassword"],
});

type FormData = {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
};

export interface RegisterFormProps {
  onSwitchMode?: (mode: FormMode) => void;
  className?: string;
  title?: string;
}

export function RegisterForm({
  title,
  onSwitchMode,
  className
}: RegisterFormProps) {

  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  
  const slots = styles();
  const t = useTranslations('form');

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
    watch,
  } = useForm<FormData>();

  const watchedPassword = watch('password');

  const onSubmit = async (data: FormData) => {
    try {
      setFormError(null);
      setIsLoading(true);

      schema.parse(data);
      
      console.log('🔍 Sending login request to /auth/register...');
      
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          username: data.username,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Ошибка при регистрации');
      }

      console.log('✅ Аккаунт успешно создан! Выполняется вход...');
      
      setTimeout(() => {
        window.location.href = '/lk';
      }, 1500);
      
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
        const errorMessage = err instanceof Error ? err.message : 'Произошла ошибка при регистрации';
        setFormError(errorMessage);
        console.error('Register error:', err);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={slots.base()}>
      {title && (
        <div className={slots.title()}>{title}</div>
      )}
      
      {formError && (
        <div className={`${slots.message()} ${
          formError.startsWith('✅') ? slots.messageSuccess() : slots.messageError()
        }`}>
          {formError}
        </div>
      )}
      
      <form className={slots.form()} onSubmit={handleSubmit(onSubmit)} noValidate>
        <Input
          {...register('username')}
          label="Имя пользователя"
          placeholder="Ваше имя"
          required={true}
          disabled={isLoading}
          error={errors.username?.message}
          colorScheme="white"
        />
        
        <Input 
          {...register('email')}
          label={t('email')}
          placeholder={t('your_working_email')}
          required={true}
          colorScheme="white"
          error={errors.email?.message}
          disabled={isLoading}
        />
        <div className={slots.passwordSection()}>
          <Input 
            {...register('password')}
            type="password"
            label={t('password')}
            placeholder={t('your_password')}
            required={true}
            colorScheme="white"
            error={errors.password?.message}
            disabled={isLoading}
          />

          {watchedPassword && (
            <div className={slots.passwordRequirements()}>
              <div className={`${slots.requirement()} ${
                watchedPassword.length >= 6 ? slots.requirementMet() : ''
              }`}>
                {watchedPassword.length >= 6 ? '✓' : '○'} Минимум 6 символов
              </div>
              <div className={`${slots.requirement()} ${
                /[A-Z]/.test(watchedPassword) ? slots.requirementMet() : ''
              }`}>
                {/[A-Z]/.test(watchedPassword) ? '✓' : '○'} Заглавная буква
              </div>
              <div className={`${slots.requirement()} ${
                /[0-9]/.test(watchedPassword) ? slots.requirementMet() : ''
              }`}>
                {/[0-9]/.test(watchedPassword) ? '✓' : '○'} Цифра
              </div>
            </div>
          )}

        </div>

        <Input
          {...register('confirmPassword')}
          type="password"
          label="Подтвердите пароль"
          placeholder="Повторите пароль"
          required={true}
          disabled={isLoading}
          error={errors.confirmPassword?.message}
          colorScheme="white"
        />
        
        <Button 
          type="submit" 
          disabled={isLoading}
        >
          {isLoading ? t('sending') : t('send_request')}
        </Button>
      </form>

      <div className={slots.links()}>
          <span className={slots.linkText()}>Уже есть аккаунт?</span>
          <button 
            type="button" 
            onClick={() => onSwitchMode?.('login')}
            className={slots.link()}
          >
            Войти
          </button>
        </div>
    </div>
  );
}