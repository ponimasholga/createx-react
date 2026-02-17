// components/ProductReviewForm/ProductReviewForm.tsx
'use client';

import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useRouter } from 'next/navigation';

import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { ReviewStars } from '@/components/ui/form/ReviewStars/ReviewStars';
import { Input } from '@/components/ui/form/Input/Input';
import { TextArea } from '@/components/ui/form/TextArea/TextArea';
import { Button } from '@/components/ui/Button/Button';

import { useTranslations } from 'next-intl';

import { FormMode } from '@/types/auth';

import { styles } from '../ProductReviewForm/ProductReviewForm.styles';
import { ImagesUploader } from '@/components/ui/form/ImagesUploader/ImagesUploader';


const schema = z.object({
  rating: z.number().min(1, "Пожалуйста, поставьте оценку").max(5, "Максимум 5 звезд"),
  comment: z.string().min(10, "Отзыв должен содержать минимум 10 символов").max(1000, "Максимум 1000 символов"),
});

type FormData = z.infer<typeof schema>;

export interface ProductReviewFormProps {
  className?: string;
  title?: string;
  productDocumentId: string;
  productTitle: string;
}

export function ProductReviewForm({
  title,
  productDocumentId,
  productTitle,
  className
}: ProductReviewFormProps) {
  const slots = styles();
  const t = useTranslations("auth");
  const tForm = useTranslations('form');
  const router = useRouter();
  
  const [formError, setFormError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isValid },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      rating: 0,
      comment: ''
    }
  });

  const onSubmit = async (data: FormData) => {
    try {
      setFormError(null);
      setIsLoading(true);

      const submitData = {
        productDocumentId,
        productTitle,
        rating: data.rating,
        comment: data.comment,
      };

      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Ошибка отправки отзыва');
      }

      console.log('✅ Отзыв отправлен:', result);
      alert('Спасибо за ваш отзыв!');
      reset();
      // router.push('/product/' + productDocumentId);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Ошибка отправки отзыва';
      setFormError(errorMessage);
      console.error('Review error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={slots.base()}>
      {title && (
        <div className={slots.title()}>{title}</div>
      )}

      <h2 className={slots.title()}>Отзыв о товаре</h2>

      {formError && (
        <div className={slots.error()}>
          {formError}
        </div>
      )}

      <input type="hidden" value={productDocumentId} readOnly />
      <input type="hidden" value={productTitle} readOnly />

      <form className={slots.form()} onSubmit={handleSubmit(onSubmit)} noValidate>

        <div className={slots.rating()}>
          <Controller
            name="rating"
            control={control}
            render={({ field }) => (
              <ReviewStars
                rating={field.value}
                onRatingChange={field.onChange}
                size={28}
              />
            )}
          />
          {errors.rating && (
            <p className="mt-1 text-sm text-red-600">{errors.rating.message}</p>
          )}
        </div>

        {/* отзыв о товаре */}
        <TextArea 
          label={tForm('review_product')}
          placeholder={tForm('review_product')}
          required={true}
        />

        {/* Достоинства */}
        <TextArea 
          label={tForm('advantages')}
          placeholder={tForm('advantages')}
          required={false}
        />

        {/* Недостатки */}
        <TextArea 
          label={tForm('flaws')}
          placeholder={tForm('flaws')}
          required={false}
        />

        <Controller
          name="images"
          control={control}
          render={({ field }) => (
            <ImagesUploader
              maxImages={5}
              maxSizeMB={5}
            />
          )}
        />

        <Button 
          type="submit" 
          disabled={isLoading || !isValid}
          className="mt-6 w-full"
        >
          {isLoading ? 'Отправка...' : 'Отправить отзыв'}
        </Button>
      </form>
    </div>
  );
}
