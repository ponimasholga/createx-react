'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, Plus, Upload, Image as ImageIcon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { styles } from './ImagesUploader.styles';

interface ImageFile {
  file: File;
  preview: string;
  progress: number;
  uploaded: boolean;
  id: string;
}

export interface ImagesUploaderProps {
  maxImages?: number;
  maxSizeMB?: number;
  name?: string;
  onFilesChange?: (files: File[]) => void;
}

export function ImagesUploader({
  maxImages = 5,
  maxSizeMB = 5,
  name = 'images',
  onFilesChange
}: ImagesUploaderProps) {
  const t = useTranslations('image-upload');
  const [images, setImages] = useState<ImageFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const slots = styles();

  const addImages = (files: FileList) => {
    const newImages: ImageFile[] = Array.from(files).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      progress: 0,
      uploaded: false,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    })).filter((img) => {
      if (img.file.size > maxSizeMB * 1024 * 1024) {
        alert(`Изображение ${img.file.name} слишком большое (${Math.round(img.file.size / 1024 / 1024)}MB)`);
        return false;
      }
      return true;
    });

    setImages(prev => {
      const updated = [...prev, ...newImages].slice(0, maxImages);
      onFilesChange?.(updated.map(img => img.file));
      return updated;
    });
  };

  const removeImage = (id: string) => {
    setImages(prev => {
      const updated = prev.filter(img => img.id !== id);
      onFilesChange?.(updated.map(img => img.file));
      return updated;
    });
  };

  const handleAddClick = () => {
    fileInputRef.current?.click();
  };

  const uploadImages = async () => {
    setIsUploading(true);
    setImages(prev => prev.map(img => ({ ...img, uploaded: false, progress: 0 })));

    for (const img of images) {
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 80));
        setImages(current => current.map(item => 
          item.id === img.id ? { ...item, progress } : item
        ));
      }
      setImages(current => current.map(item => 
        item.id === img.id ? { ...item, progress: 100, uploaded: true } : item
      ));
    }
    
    setIsUploading(false);
  };

  useEffect(() => {
    return () => {
      images.forEach(img => URL.revokeObjectURL(img.preview));
    };
  }, []);

  const canAddMoreImages = images.length < maxImages;

  return (
    <div className={slots.base()}>
      <div className={slots.previewContainer()}>
        {images.map((img) => (
          <div key={img.id} className={slots.previewItem()}>
            <img
              src={img.preview}
              alt={img.file.name}
              className={slots.previewImage()}
            />
            {img.progress > 0 && !img.uploaded && (
              <div className={slots.progressBar()}>
                <div 
                  className={slots.progressFill()}
                  style={{ width: `${img.progress}%` }}
                />
              </div>
            )}

            {img.uploaded && (
              <div className={slots.uploadedIcon()}>
                <ImageIcon size={10} />
              </div>
            )}
            
            <button
              type="button"
              onClick={() => removeImage(img.id)}
              className={slots.removeButton()}
              aria-label="Удалить изображение"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        
        {canAddMoreImages && (
          <div className={slots.addImageButton()} onClick={handleAddClick}>
            <Plus className={slots.addImageIcon()} />
            <span className={slots.addImageText()}>
              {images.length === 0 ? 'Добавить' : `+${maxImages - images.length}`}
            </span>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        name={name}
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => e.target.files && addImages(e.target.files!)}
        className="hidden"
        disabled={isUploading || !canAddMoreImages}
      />

      {images.length > 0 && !isUploading && (
        <button
          type="button"
          onClick={uploadImages}
          className={slots.uploadButton()}
          disabled={isUploading}
        >
          <ImageIcon size={20} />
          Загрузить {images.length} фото
        </button>
      )}

      <p className={slots.info()}>
        Максимум {maxImages} фото • до {maxSizeMB}MB каждое
      </p>
    </div>
  );
}
