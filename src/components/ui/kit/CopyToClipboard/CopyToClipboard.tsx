// components/CopyToClipboard.tsx
'use client';

import React, { useState } from 'react';

import { Copy, Check } from 'lucide-react';

import { styles } from './CopyToClipboard.styles';

export interface CopyToClipboardProps {
  content: string;
  className?: string;
}

export function CopyToClipboard({
  content,
  className,
}: CopyToClipboardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!content) return;

    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch(error) {
      console.log('error', error)
    }
  }

  const slots = styles();

  return (
    <div className={slots.base({className})}>
      {content}
      <div 
        className={slots.icon()}
        onClick={handleCopy}
      >
        {copied ? (
          <Check size={18} className="text-green-600" />
        ) : (
          <Copy size={18} className="text-black-600" />
        )}
      </div>
     
    </div>
  );
}