'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { styles } from './UserDropdown.styles';
import Link from 'next/link';

export function UserDropdown() {
  const { user, logout, isLoading } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const slots = styles();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogoutConfirm = async () => {
    await logout();

    setShowLogoutModal(false);
    setIsOpen(false);
    window.location.href = '/';
  }

  const handleLogoutCancel = () => {
    setShowLogoutModal(false);
  };

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  return (
    <>
      <div className={slots.base()}>
        <div className={slots.wrap()}>
          {user && (
            <Link href="/lk" className={slots.name()}>{user.username}</Link>
          )}
          {!user && (
            <Link  href="/auth" className={slots.name()}>Войти</Link>
          )}
        </div>
        <div className={slots.dropdown()}>
          <div className={slots.dropdownWrap()}>
            <div className={slots.dropdownItem()}>Личные данные</div>
            <div className={slots.dropdownItem()} onClick={handleLogoutClick}>Выход</div>
          </div>
        </div>
      </div>
      {showLogoutModal && (
        <div className={slots.modalOverlay()}>
        <div className={slots.modal()}>
          <h3 className={slots.modalTitle()}>Выход из системы</h3>

          <p>Вы уверены, что хотите выйти?</p>
          
            <button
              onClick={handleLogoutCancel}
            >
              Отмена
            </button>
            <button
              onClick={handleLogoutConfirm}
            >
              Выйти
            </button>
          </div>
        </div>
      )}
    </>
  );
}