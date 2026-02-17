// components/UserProfile/UserProfile.tsx
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/form/Input/Input';
import { Button } from '@/components/ui/Button/Button';

import Image from 'next/image';

import { styles } from './UserProfile.styles';

// Схема валидации для профиля
const profileSchema = z.object({
  username: z.string().min(2, "Имя пользователя должно содержать минимум 2 символа"),
  email: z.string().email("Введите корректный email"),
});

type ProfileFormData = z.infer<typeof profileSchema>;

interface User {
  id: number;
  username: string;
  avatar?: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
}

interface UserProfileProps {
  user: User;
}

export function UserProfile({ user }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  const slots = styles();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: user.username,
      email: user.email,
    },
  });

  // Включение режима редактирования
  const handleEdit = () => {
    setIsEditing(true);
    setMessage(null);
  };

  // Отмена редактирования
  const handleCancel = () => {
    setIsEditing(false);
    reset();
    setMessage(null);
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploadingAvatar(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append('files', file);

      const response = await fetch('/api/user/avatar', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Ошибка при загрузке аватара');
      }

      setMessage({
        type: 'success',
        text: 'Аватар успешно обновлен!'
      });
      
      window.location.reload();

    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Произошла ошибка'
      });
    } finally {
      setIsUploadingAvatar(false);
    }
  };

    // Удаление аватара
  const handleAvatarRemove = async () => {
    setIsUploadingAvatar(true);
    setMessage(null);

    try {
      const response = await fetch('/api/user/avatar', {
        method: 'DELETE',
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Ошибка при удалении аватара');
      }

      setMessage({
        type: 'success',
        text: 'Аватар успешно удален!'
      });
      
      window.location.reload();
      
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Произошла ошибка'
      });
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  // Сохранение изменений
  const onSubmit = async (data: ProfileFormData) => {
    setIsLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Ошибка при сохранении');
      }

      setMessage({
        type: 'success',
        text: 'Данные успешно обновлены!'
      });
      
      setIsEditing(false);
      // Можно обновить страницу или обновить данные через props
      window.location.reload();
      
    } catch (error) {
      setMessage({
        type: 'error',
        text: error instanceof Error ? error.message : 'Произошла ошибка'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Форматирование даты
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className={slots.wrap()}>
      {message && (
        <div className={`${slots.message()} ${message.type === 'success' ? slots.messageSuccess() : slots.messageError()}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className={slots.form()}>
        <div className={slots.mainSection()}>
          <div className={slots.avatarSection()}>
            <div className={slots.avatarWrap()}>
              <div className={slots.avatarControl()}>
                <button 
                  type="button"
                  onClick={() => document.getElementById('avatar-upload')?.click()}
                  className={slots.avatarControlItem()}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 3.99998H4C3.46957 3.99998 2.96086 4.2107 2.58579 4.58577C2.21071 4.96084 2 5.46955 2 5.99998V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M18.5 2.49998C18.8978 2.10216 19.4374 1.87866 20 1.87866C20.5626 1.87866 21.1022 2.10216 21.5 2.49998C21.8978 2.89781 22.1213 3.43737 22.1213 3.99998C22.1213 4.56259 21.8978 5.10216 21.5 5.49998L12 15L8 16L9 12L18.5 2.49998Z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
                <button 
                  type="button"
                  onClick={handleAvatarRemove}
                  className={slots.avatarControlItem()}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 6H5H21" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M10 11V17" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M14 11V17" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
              </div>
              {user.avatar && (
                <Image
                  src={user.avatar} 
                  width={360}
                  height={360}
                  alt={`Аватар ${user.username}`}
                  className={slots.avatarImage()}
                />
              )}
              <input
                type="file"
                id="avatar-upload"
                accept="image/*"
                onChange={handleAvatarUpload}
                className={slots.fileInput()}
                disabled={isUploadingAvatar}
              />
            </div>
            <div>
              <label >Дата регистрации</label>
                <div >
                  {user.createdAt ? formatDate(user.createdAt) : 'Не указана'}
                </div>
            </div>
          </div>
          
          <div className={slots.mainBlock()}>
            <Input
              {...register('username')}
              label="Имя пользователя"
              placeholder="Введите ваше имя"
              required={true}
              disabled={!isEditing || isLoading}
              error={errors.username?.message}
              colorScheme="white"
            />

            <Input
              {...register('email')}
              type="email"
              label="Email"
              placeholder="Введите ваш email"
              required={true}
              colorScheme="white"
              disabled={!isEditing || isLoading}
              error={errors.email?.message}
            />
          </div>
        </div>
        
        <div className={slots.section()}>
          <h3 className={slots.sectionTitle()}>Безопасность</h3>
        </div>
        

        {/* Кнопки действий */}
        <div >
          {!isEditing ? (
            <Button type="button" onClick={handleEdit} >
              Редактировать
            </Button>
          ) : (
            <div >
              <Button 
                type="button" 
                onClick={handleCancel}
                disabled={isLoading}
              >
                Отмена
              </Button>
              <Button 
                type="submit" 
                disabled={isLoading}
              >
                {isLoading ? 'Сохранение...' : 'Сохранить'}
              </Button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}