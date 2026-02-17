'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z, ZodError } from 'zod';
import { TextArea } from '@/components/ui/form/TextArea/TextArea';
import { Button } from '@/components/ui/Button/Button';
import { Rating } from '@/components/ui/kit/Rating/Rating';

import { styles } from '../CommentForm/CommentForm.styles';
import { useRouter } from 'next/navigation';
import { SafeUser } from '@/lib/session';

import { useTranslations } from 'next-intl';

import { Comment, ContentVariants, CommentVariants, CommentAuthor } from '@/types/comment';

type FormData = {
  content: string;
  rating?: number;
};

export interface CommentFormProps {
  contentId: string | number;
  contentVariants: ContentVariants;  // 'news' | 'product'
  onSuccess?: (comment: Comment) => void;
  currentUser?: CommentAuthor | null;
  
  // Автоматически определяем тип формы
  autoDetectType?: boolean; // true = автоматически, false = ручная настройка
  
  // Или ручная настройка
  formType?: CommentVariants; // 'comment' | 'review' (переопределяет автоопределение)
  
  // Для отзывов
  requireRating?: boolean;
  maxImages?: number;
  maxImageSize?: number;
  className?: string;
  productName?: string;
}

export function CommentForm({
  contentId,
  formType,
  currentUser,
  contentVariants,
  onSuccess,
  className,
  maxImages = 3,
  maxImageSize = 5
}: CommentFormProps) {

  const getFormType = (): CommentVariants => {
    if (formType) return formType;
    
    return contentVariants === 'product' ? 'review' : 'comment';
  };

  const currentFormType = getFormType();
  const isReview = currentFormType === 'review';

  const schema = z.object({
    content: z
      .string()
      .min(3, { message: 'Комментарий должен содержать минимум 3 символа' })
      .max(1000, { message: 'Комментарий не может превышать 1000 символов' })
      .trim(),
    
    rating: isReview 
      ? z.number()
          .min(1, { message: 'Выберите оценку от 1 до 5' })
          .max(5, { message: 'Выберите оценку от 1 до 5' })
      : z.number().optional(),

    images: z
      .any()
      .optional()
  });

  type FormData = z.infer<typeof schema>;

  const form = useTranslations('form');
  const common = useTranslations('common');

  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  
  const [debugInfo, setDebugInfo] = useState<string[]>([]);

  const strapiUrl = process.env.NEXT_PUBLIC_APP_STRAPI_URL;

  const addDebug = (msg: string) => {
    console.log('🔍 [CommentForm] DEBUG:', msg);
    setDebugInfo(prev => [...prev.slice(-5), msg]);
  };

  const isAuthenticated = !!currentUser;

  const {
    register,
    handleSubmit,
    reset,
    setError,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    shouldUnregister: true,
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {

  }

const onSubmit = async (data: FormData) => {
  try {
    setFormError(null);
    setIsLoading(true);
    
    if (!isAuthenticated) {
      setFormError('Необходимо войти в систему');
      return;
    }

    if (!currentUser?.jwtToken) {
      setFormError('Токен авторизации не найден');
      return;
    }

    if (!currentUser?.id) {
      setFormError('Пользователь не найден');
      return;
    }

    const payload = {
      content: data.content.trim(),
      content_variant: contentVariants,
      content_id: contentId.toString(),
      authorId: currentUser.id,
      comment_status: 'pending' as const,
      type: formType,

      ...(isReview && data.rating && { rating: data.rating }),
      
      isEdited: false,
      verifiedPurchase: false,
      helpfulCount: 0
    };

    console.log('📤 Отправляем в Strapi:', payload);
    
    const response = await fetch(`${strapiUrl}/api/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${currentUser.jwtToken}`,
      },
      body: JSON.stringify({ data: payload }),
    });

    const result = await response.json();

    if (!response.ok) {
      const errorMsg = result.error?.message || 'Ошибка при отправке';
      throw new Error(errorMsg);
    }

    const newComment: Comment = {
      id: result.data.id,
      content: result.data.content,
      content_variant: result.data.content_variant,
      content_id: result.data.content_id,
      comment_status: result.data.comment_status,
      type: result.data.type || formType,
      rating: result.data.rating,
      isEdited: result.data.isEdited || false,
      createdAt: result.data.createdAt,
      updatedAt: result.data.updatedAt,
      publishedAt: result.data.publishedAt,
      author: {
        id: currentUser.id,
        username: currentUser.username,
        email: currentUser.email,
        avatar: currentUser.avatar,
      }
    };

    if (onSuccess) {
      onSuccess(newComment);
    }

    reset();

  } catch (err) {
      console.error('🔍 [CommentForm] Ошибка в onSubmit:', err);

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
        const errorMessage = err instanceof Error ? err.message : 'Ошибка при отправке комментария';
        setFormError(errorMessage);
        console.error('Comment submission error:', err);
      }
    } finally {
      console.log('🔍 [CommentForm] finally, isLoading в false');
      setIsLoading(false);
    }
  };

  const slots = styles();

  const renderAuthStatus = () => {
    if (!isAuthenticated) {
      return (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            Для комментирования необходимо{' '}
            <button
              type="button"
              onClick={() => {
                console.log('🔍 [CommentForm] Клик по кнопке войти');
                router.push('/login');
              }}
              className="text-blue-600 hover:text-blue-800 underline font-medium"
            >
              войти в систему
            </button>
          </p>
        </div>
      );
    }

    return (
      <div className="flex items-center mb-4 p-3 bg-gray-50 rounded-lg">
        {currentUser?.avatar && (
          <img
            src={currentUser.avatar}
            alt="Avatar"
            className="w-8 h-8 rounded-full mr-3"
          />
        )}
        <div>
          <p className="text-sm font-medium text-gray-900">
            {currentUser.username || 'Пользователь'}
          </p>
          <p className="text-xs text-gray-500">
            Ваш комментарий будет отправлен на модерацию
          </p>
        </div>
      </div>
    );
  };

  
  const [strapiFields, setStrapiFields] = useState<{
    existing: string[];
    missing: string[];
  } | null>(null);

  useEffect(() => {
    const checkStrapiFields = async () => {
      try {
        // Получаем один комментарий, чтобы увидеть все поля
        const response = await fetch(`${strapiUrl}/api/comments?fields=*&pagination[limit]=1`);
        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
          const sample = data.data[0];
          const existingFields = Object.keys(sample);
          
          // Поля, которые нам нужны
          const requiredFields = [
            'type',       // 'comment' | 'review'
            'rating',     // 1-5
            'authorId',   // ID автора
            'isEdited',   // boolean
            'verifiedPurchase', // boolean
            'helpfulCount' // number
          ];
          
          const missingFields = requiredFields.filter(
            field => !existingFields.includes(field)
          );
          
          setStrapiFields({
            existing: existingFields,
            missing: missingFields
          });
          
          console.log('📊 Поля в Strapi:', {
            существующие: existingFields,
            отсутствующие: missingFields
          });
        }
      } catch (error) {
        console.error('Ошибка проверки полей Strapi:', error);
      }
    };
    
    checkStrapiFields();
  }, [strapiUrl]);

  return (
    <div className={slots.base()}>
      <div className={slots.title()}>Оставить комментарий</div>
      {strapiFields && (
        <div className="mb-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
          <h4 className="font-bold text-purple-800 mb-2">Поля Strapi:</h4>
          <div className="text-sm">
            <p className="mb-1">
              <span className="font-medium">Существуют:</span>{' '}
              {strapiFields.existing.join(', ')}
            </p>
            {strapiFields.missing.length > 0 && (
              <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded">
                <p className="font-medium text-yellow-800">Отсутствуют поля:</p>
                <ul className="list-disc pl-4 mt-1">
                  {strapiFields.missing.map(field => (
                    <li key={field} className="text-yellow-700">{field}</li>
                  ))}
                </ul>
                <p className="text-xs text-yellow-600 mt-2">
                  Добавьте эти поля в Strapi админке: Content Builder → Comments
                </p>
              </div>
            )}
          </div>
        </div>
      )}
      <div className="mb-4 p-2 bg-gray-100 text-xs text-gray-700 rounded">
        <div className="font-bold mb-1">Дебаг:</div>
        <div className="space-y-1">
          <div>Токен: {currentUser?.jwtToken ? '✓ найден' : '✗ не найден'}</div>
          <div>Авторизация: {isAuthenticated ? '✓ да' : '✗ нет'}</div>
          <div>Пользователь: {currentUser?.username || 'неизвестен'}</div>
          <div>contentId: {contentId}</div>
          <div>contentVariants: {contentVariants}</div>
        </div>
        {debugInfo.length > 0 && (
          <div className="mt-2">
            <div className="font-bold mb-1">Логи:</div>
            {debugInfo.map((msg, i) => (
              <div key={i} className="truncate">• {msg}</div>
            ))}
          </div>
        )}
      </div>
      
      {renderAuthStatus()}
      
      {formError && (
        <div className={slots.error()}>
          {formError}
        </div>
      )}
      
      <form 
        className={slots.form()} 
        onSubmit={(e) => {
          console.log('🔍 [CommentForm] Форма submit event');
          e.preventDefault();
          handleSubmit(onSubmit)(e);
        }} 
        noValidate
      >

      {isReview && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ваша оценка *
          </label>
          <Rating
            value={watch('rating')}
            onChange={(rating) => setValue('rating', rating)}
          />
          {errors.rating && (
            <p className="mt-1 text-sm text-red-600">{errors.rating.message}</p>
          )}
        </div>
      )}
      
        <TextArea 
          {...register('content')}
          label={form('message')}
          placeholder={form('your_message')}
          required={true}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
            console.log('🔍 [CommentForm] TextArea onChange:', e.target.value.length);
          }}
        />

        <div className={slots.uploadFile()}>
          <label className={slots.uploadFileLabel()}>
            {common('attach_images')}
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            className={slots.uploadFileInput()}
            />
            <p className={slots.uploadFileInfo()}>
              До {maxImages} изображений, не более {maxImageSize}MB каждое
            </p>
        </div>
        
        <Button 
          type="submit" 
          disabled={!isAuthenticated || isLoading}
          onClick={() => console.log('🔍 [CommentForm] Кнопка нажата')}
        >
          {isLoading ? 'Отправка...' : 'Отправить комментарий'}
        </Button>
      </form>
    </div>
  );
}