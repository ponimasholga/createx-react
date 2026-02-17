// src/app/api/user/avatar/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/session';
import { strapiService } from '@/lib/strapi';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('files') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Конвертируем File в Buffer для отправки в Strapi
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Создаем FormData для Strapi
    const strapiFormData = new FormData();
    const blob = new Blob([buffer], { type: file.type });
    strapiFormData.append('files', blob, file.name);

    // Загружаем файл в Strapi
    const uploadResponse = await fetch(`${process.env.NEXT_PUBLIC_APP_STRAPI_URL}/api/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: strapiFormData,
    });

    const uploadResult = await uploadResponse.json();

    if (!uploadResponse.ok) {
      throw new Error(uploadResult.error?.message || 'Upload failed');
    }

    const uploadedFile = uploadResult[0];

    // Обновляем пользователя с новым аватаром
    const updateResponse = await fetch(`${process.env.NEXT_PUBLIC_APP_STRAPI_URL}/api/users/${user.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({
        avatar: uploadedFile.id,
      }),
    });

    const updateResult = await updateResponse.json();

    if (!updateResponse.ok) {
      throw new Error(updateResult.error?.message || 'Update failed');
    }

    return NextResponse.json({ 
      message: 'Avatar updated successfully',
      avatar: uploadedFile 
    });

  } catch (error) {
    console.error('Avatar upload error:', error);
    return NextResponse.json(
      { error: 'Failed to upload avatar' },
      { status: 500 }
    );
  }
}

// src/app/api/user/avatar/route.ts - добавляем DELETE метод
export async function DELETE(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    // Обновляем пользователя, удаляя аватар
    const updateResponse = await fetch(`${process.env.NEXT_PUBLIC_APP_STRAPI_URL}/api/users/${user.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.STRAPI_API_TOKEN}`,
      },
      body: JSON.stringify({
        avatar: null,
      }),
    });

    const updateResult = await updateResponse.json();

    if (!updateResponse.ok) {
      throw new Error(updateResult.error?.message || 'Update failed');
    }

    return NextResponse.json({ 
      message: 'Avatar removed successfully' 
    });

  } catch (error) {
    console.error('Avatar remove error:', error);
    return NextResponse.json(
      { error: 'Failed to remove avatar' },
      { status: 500 }
    );
  }
}