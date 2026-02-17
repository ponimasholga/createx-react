const STRAPI_URL = process.env.NEXT_PUBLIC_APP_STRAPI_URL || 'http://localhost:1337';

export interface SubscriptionData {
  email: string;
}

export class SubscriptionService {
  static async subscribe(data: SubscriptionData) {
    try {
      const response = await fetch(`${STRAPI_URL}/api/subscribers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: {
            email: data.email,
            subscriptionStatus: 'pending',
          }
        }),
      });

      const responseData = await response.json();

      if (!response.ok) {
        if (response.status === 400) {
          const errorMessage = responseData?.error?.message || 'Этот email уже подписан';
          return {
            success: false,
            error: errorMessage
          };
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return {
        success: true,
        data: responseData.data,
        message: 'Проверьте почту для подтверждения подписки!'
      };
    } catch (error: any) {
      console.error('Subscription error:', error);
      
      return {
        success: false,
        error: error.message || 'Произошла ошибка при подписке'
      };
    }
  }
}