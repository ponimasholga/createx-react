'use client';

import { useState } from 'react';
import { useUserSettings } from '@/hooks/useUserSettings';
import { SettingsToggle } from '@/components/ui/kit/SettingsToggle/SettingsToggle';

import { styles } from './UserSettings.styles';

interface UserSettingsProps {
  user: {
    id: number;
    subscribed_to_promotions?: boolean;
    subscribed_to_new_products?: boolean;
    subscribed_to_order_notifications?: boolean;
  };
  jwt: string;
}

export const UserSettings = ({ user, jwt }: UserSettingsProps) => {
  console.log('👤 UserSettings props:', { 
    user, 
    jwt: jwt ? `Present (${jwt.substring(0, 10)}...)` : 'MISSING',
    userFields: {
      promotions: user.subscribed_to_promotions,
      newProducts: user.subscribed_to_new_products,
      orderNotifications: user.subscribed_to_order_notifications
    }
  });

  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  const initialSettings = {
    subscribed_to_promotions: user.subscribed_to_promotions ?? true,
    subscribed_to_new_products: user.subscribed_to_new_products ?? false,
    subscribed_to_order_notifications: user.subscribed_to_order_notifications ?? true,
  };

  const { settings, isLoading, error, updateSetting } = useUserSettings({
    jwt,
    initialSettings
  });

  const handleSettingChange = async (key: keyof typeof settings, value: boolean) => {
    console.log('🎯 handleSettingChange:', { key, value, currentJWT: jwt ? 'Present' : 'MISSING' });
    
    const success = await updateSetting(key, value);
    
    if (success) {
      console.log('✅ Settings saved successfully');
      setSaveStatus('success');
    } else {
      console.log('❌ Failed to save settings');
      setSaveStatus('error');
    }
    
    setTimeout(() => setSaveStatus('idle'), 3000);
  };

  const slots = styles();

  return (
    <div className={slots.base()}>
      <p className={slots.description()}>
        Управляйте настройками вашего аккаунта и предпочтениями
      </p>

      <h3 className={slots.subtitle()}>Уведомления</h3>

      <div className={slots.list()}>
        {/* Статус сообщения */}
        {saveStatus === 'success' && (
          <div className="py-2">
            <div className="text-sm text-green-600 bg-green-50 px-3 py-2 rounded-md">
              Настройки успешно сохранены
            </div>
          </div>
        )}
        
        {saveStatus === 'error' && (
          <div className="py-2">
            <div className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-md">
              Ошибка при сохранении настроек
            </div>
          </div>
        )}

        {error && (
          <div className="py-2">
            <div className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-md">
              {error}
            </div>
          </div>
        )}

        {/* Переключатели настроек */}
        <SettingsToggle
          enabled={settings.subscribed_to_promotions}
          onChange={(value) => handleSettingChange('subscribed_to_promotions', value)}
          label="Акции и скидки"
          description="Получать уведомления о специальных предложениях и распродажах"
        />

        <SettingsToggle
          enabled={settings.subscribed_to_new_products}
          onChange={(value) => handleSettingChange('subscribed_to_new_products', value)}
          label="Новинки"
          description="Узнавать первым о новых товарах в каталоге"
        />

        <SettingsToggle
          enabled={settings.subscribed_to_order_notifications}
          onChange={(value) => handleSettingChange('subscribed_to_order_notifications', value)}
          label="Уведомления о заказах"
          description="Получать информацию о статусе ваших заказов"
        />
      </div>

      <div className="bg-gray-50 px-6 py-4 text-sm text-gray-500 rounded-b-lg">
        <p>Все уведомления отправляются на ваш email адрес</p>
      </div>
    </div>
  );
};