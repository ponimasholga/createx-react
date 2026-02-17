'use client';

import React, { useState } from 'react';
import { Input } from '@/components/ui/form/Input/Input';
import { TextArea } from '@/components/ui/form/TextArea/TextArea';
import { Button } from '@/components/ui/Button/Button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { styles } from '../QuestionForm/QuestionForm.styles';
import { SuccessMessage } from '@/components/ui/form/SuccessMessage/SuccessMessage';

export interface QuestionFormProps {
  className?: string;
  title?: string;
}

export const questionFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'form.errors.name.min' })
    .max(50, { message: 'form.errors.name.max' })
    .regex(/^[a-zA-Zа-яА-ЯёЁ\s]+$/, { message: 'form.errors.name.invalid' }),
  
  phone: z
    .string()
    .min(10, { message: 'form.errors.phone.min' })
    .max(20, { message: 'form.errors.phone.max' })
    .regex(/^[\+]?[0-9\s\-\(\)]+$/, { message: 'form.errors.phone.invalid' }),
  
  message: z
    .string()
    .min(10, { message: 'form.errors.message.min' })
    .max(1000, { message: 'form.errors.message.max' }),
});

export type QuestionFormData = z.infer<typeof questionFormSchema>;

export function QuestionForm({ title, className }: QuestionFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuestionFormData>({
    resolver: zodResolver(questionFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      message: '',
    },
  });

  const onSubmit = async (data: QuestionFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/form/send-question', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Ошибка при отправке');
      }

      setIsSuccess(true);
      reset();

      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);

    } catch (error) {
      console.error('Form submission error:', error);
      
      setSubmitError(
        error instanceof Error 
          ? error.message 
          : t('errors.submission_failed') || 'Ошибка при отправке формы'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const slots = styles();
  const t = useTranslations("form");

  if (isSuccess) {
    return (
      <div className={slots.base({ className })}>
        <SuccessMessage 
          title={t('success.title')}
          message={t('success.message')}
          onClose={() => setIsSuccess(false)}
        />
      </div>
    );
  }

  return (
    <div className={slots.base({ className })}>
      <div className={slots.title()}>{t('title.want_to_know_more')}</div>
      
      <form onSubmit={handleSubmit(onSubmit)} className={slots.form()}>
        <div className={slots.field()}>
          <Input 
            label={t('name')}
            placeholder={t('your_name')}
            required={true}
            colorScheme="white"
            error={errors.name?.message ? t(errors.name.message) : undefined}
            {...register('name')}
          />
        </div>
        
        <div className={slots.field()}>
          <Input 
            label={t('phone')}
            placeholder={t('your_phone_number')}
            required={true}
            colorScheme="white"
            error={errors.phone?.message ? t(errors.phone.message) : undefined}
            {...register('phone')}
          />
        </div>
        
        <div className={slots.fieldText()}>
          <TextArea 
            label={t('message')}
            placeholder={t('your_message')}
            required={true}
            textAreaClass='h-12.5'
            error={errors.message?.message ? t(errors.message.message) : undefined}
            {...register('message')}
          />
        </div>
        
        {submitError && (
          <div className={slots.errorMessage()}>
            {submitError}
          </div>
        )}
        
        <div className={slots.fieldBtn()}>
          <Button
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? t('sending') : t('send')}
          </Button>
        </div>
      </form>
    </div>
  );
}