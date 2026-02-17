// hooks/useUserSettings.ts
'use client';

import { useState } from 'react';
import { strapiService } from '@/lib/strapi';

interface NotificationSettings {
  subscribed_to_promotions: boolean;
  subscribed_to_new_products: boolean;
  subscribed_to_order_notifications: boolean;
}

interface UseNotificationSettingsProps {
  jwt: string;
  initialSettings: NotificationSettings;
}

export const useUserSettings = ({ 
  jwt, 
  initialSettings 
}: UseNotificationSettingsProps) => {
  const [settings, setSettings] = useState<NotificationSettings>(initialSettings);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateSetting = async (key: keyof NotificationSettings, value: boolean) => {
    console.log('🔄 updateSetting START:', { key, value, jwt: jwt ? `Present (${jwt.substring(0, 10)}...)` : 'MISSING' });
    
    if (!jwt) {
      const errorMsg = 'No authentication token - jwt is null or empty';
      console.error('❌ JWT check failed:', errorMsg);
      setError(errorMsg);
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      const updateData = { [key]: value };
      console.log('📤 Preparing Strapi request:', { 
        updateData, 
        endpoint: '/api/users/me',
        method: 'PUT'
      });
      
      // console.log('🔧 Calling strapiService.updateUserSettings...');
      const updatedUser = await strapiService.updateUserSettings(jwt, updateData);
      // console.log('✅ Strapi response success:', updatedUser);
      
      setSettings(prev => ({
        ...prev,
        [key]: value
      }));
      
      console.log('✅ Settings updated locally - returning true');
      return true;
      
    } catch (err) {
      console.error('❌ Strapi request failed:', err);
      console.error('❌ Error details:', {
        message: err instanceof Error ? err.message : 'Unknown error',
        name: err instanceof Error ? err.name : 'Unknown',
        stack: err instanceof Error ? err.stack : 'No stack'
      });
      
      const message = err instanceof Error ? err.message : 'Failed to update settings';
      setError(message);
      return false;
    } finally {
      console.log('🏁 updateSetting completed, setting loading to false');
      setIsLoading(false);
    }
  };

  return {
    settings,
    isLoading,
    error,
    updateSetting,
  };
};