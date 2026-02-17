'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z, ZodError } from 'zod';

import { Input } from '@/components/ui/form/Input/Input';
import { Button } from '@/components/ui/Button/Button';

import { SubscriptionService } from '@/services/subscription.service';

import { useTranslations } from 'next-intl';

import { styles } from './SubscribeForm.styles';

const schema = z.object({
  email: z.string().min(1, "Email обязателен").email("Неверный формат email"),
});

type FormData = {
  email: string;
};

export interface SubscribeFormProps {}

export function SubscribeForm({}: SubscribeFormProps) {
  const slots = styles();
  const t = useTranslations('subscribe');

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const [serverMessage, setServerMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const onSubmit = async (data: FormData) => {
    setServerMessage(null);

    try {
      schema.parse(data);
      const result = await SubscriptionService.subscribe(data);

      if (result.success) {
        setServerMessage({
          type: 'success',
          text: result.message || t('success_message')
        });
        reset(); 
      } else {
        setServerMessage({
          type: 'error',
          text: result.error || t('error_message')
        });
      }
    } catch (error: any) {
      console.error('Form submission error:', error);
      setServerMessage({
        type: 'error',
        text: error.message || t('error_message')
      });
    }
  };

  return (
    <form className={slots.base()} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={slots.title()}>{t('subscribe_title')}</div>

      <div className={slots.wrap()}>
        <Input
          {...register('email')}
          placeholder={t('placeholder')}
          required={true}
          inputClass="flex-grow rounded-r-none"
          colorScheme="grey"
          error={errors.email?.message}
        />
        <Button type="submit" buttonClassName="rounded-l-none" disabled={isSubmitting}>
          {isSubmitting ? t('sending') : t('button_text')}
        </Button>
      </div>

      {serverMessage && (
        <div className={slots.warning({
          success: serverMessage.type === 'success' 
        })}>
          {serverMessage.text}
        </div>
      )}

      <div className={slots.info()}>{t('subscribe_text')}</div>
    </form>
  );
}
