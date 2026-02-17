// components/AuthForm/AuthForm.tsx
'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z, ZodError } from 'zod';
import { Input } from '@/components/ui/form/Input/Input';
import { Button } from '@/components/ui/Button/Button';
import { useTranslations } from 'next-intl';
import { styles } from '../AuthForm/AuthForm.styles';
import { useRouter } from 'next/navigation';
import { FormMode } from '@/types/auth';

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required").min(6, "Password must be at least 6 characters"),
});

type FormData = {
  email: string;
  password: string;
};

export interface AuthFormProps {
  onSwitchMode?: (mode: FormMode) => void;
  className?: string;
  title?: string;
}

export function AuthForm({
  title,
  onSwitchMode,
  className
}: AuthFormProps) {
  const slots = styles();
  const t = useTranslations("auth");
  const tForm = useTranslations('form');
  const router = useRouter();
  
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);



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
      
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Login failed');
      }

      console.log('✅ Login successful:', result.user);
      alert('Login successful!');
      router.push('/lk');
      
    } catch (err) {
      if (err instanceof ZodError) {
        err.issues.forEach((issue) => {
          if (issue.path.length > 0) {
            setError(issue.path[0] as keyof FormData, {
              type: "manual",
              message: issue.message,
            });
          }
        });
      } else {
        const errorMessage = err instanceof Error ? err.message : 'Login failed';
        setFormError(errorMessage);
        console.error('Auth error:', err);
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
        <div className={slots.error()}>
          {formError}
        </div>
      )}
      
      <form className={slots.form()} onSubmit={handleSubmit(onSubmit)} noValidate>
        <Input 
          {...register('email')}
          label={tForm('email')}
          placeholder={tForm('your_working_email')}
          required={true}
          colorScheme="white"
          error={errors.email?.message}
          disabled={isLoading}
        />
        
        <Input 
          {...register('password')}
          type="password"
          label={tForm('password')}
          placeholder={tForm('your_password')}
          required={true}
          colorScheme="white"
          error={errors.password?.message}
          disabled={isLoading}
        />
        
        <Button 
          type="submit" 
          disabled={isLoading}
        >
          {isLoading ? tForm('sending') : tForm('send_request')}
        </Button>
      </form>

      <div className={slots.links()}>
        <button 
          type="button" 
          onClick={() => onSwitchMode?.('forgot-password')}
          className={slots.link()}
        >
          {t('forgot_your_password')}
        </button>
        <button 
          type="button" 
          onClick={() => onSwitchMode?.('register')}
          className={slots.link()}
        >
          {t('register')}
        </button>
      </div>
    </div>
  );
}