'use client';
import '@/styles/globals.css'
import React, { ReactNode } from 'react';

interface LayoutNewsProps {
  children: ReactNode;
}

export function LayoutNews({ children }: LayoutNewsProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-black-800 text-white p-4">
        
      </header>
      <main className="flex-grow mx-auto w-full">{children}</main>
      <footer className="bg-black-800 text-white p-4">Footer</footer>
    </div>
  );
}
