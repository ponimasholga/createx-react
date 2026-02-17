// src/app/api/user/profile/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/session';

export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const { username, email } = await request.json();

    // Обновляем пользователя в Strapi
    const updateResponse = await fetch(`${process.env.NEXT_PUBLIC_APP_STRAPI_URL}/api/users/${user.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({
        username,
        email,
      }),
    });

    const updateResult = await updateResponse.json();

    if (!updateResponse.ok) {
      throw new Error(updateResult.error?.message || 'Update failed');
    }

    return NextResponse.json({ 
      message: 'Profile updated successfully',
      user: updateResult 
    });

  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}