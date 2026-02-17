'use client';

import React, { useState } from 'react';
import { styles } from './AuthFormSection.styles';
import { AuthForm } from '@/components/features/form/AuthForm/AuthForm';
import { RegisterForm } from '@/components/features/form/RegisterForm/RegisterForm';
import { ForgotPasswordForm } from '@/components/features/form/ForgotPasswordForm/ForgotPasswordForm';
import Image from 'next/image';
import { FormMode } from '@/types/auth';


import { useTranslations } from 'next-intl';

type AnimationState = 'entering' | 'exiting' | 'static';


export interface AuthFormSectionProps {
  locale: string;
}

export function AuthFormSection({locale}: AuthFormSectionProps) {

  const [formMode, setFormMode] = useState<FormMode>('login');
  const [displayMode, setDisplayMode] = useState<FormMode>('login');
  const [headerAnimation, setHeaderAnimation] = useState<AnimationState>('static');
  const t = useTranslations("auth");

  const handleSwitchMode = (newMode: FormMode) => {
    if (newMode === formMode) return;
    setDisplayMode(newMode);
    setFormMode(newMode);
  };

  const renderForm = () => {
    const formProps = {
      onSwitchMode: handleSwitchMode
    };

    switch (displayMode) {
      case 'login':
        return <AuthForm {...formProps} />;
      case 'register':
        return <RegisterForm {...formProps} />;
      case 'forgot-password':
        return <ForgotPasswordForm {...formProps} />;
      default:
        return <AuthForm {...formProps} />;
    }
  };

  const getTitle = () => {
    switch (displayMode) {
      case 'login': return t('auth_form_title');
      case 'register': return t('create_form_title');
      case 'forgot-password': return t('reset_form_title');
      default: return 'Welcome back!';
    }
  };

  const getDescription = () => {
    switch (displayMode) {
      case 'login': return t('auth_form_text');
      case 'register': return t('create_form_text');
      case 'forgot-password': return t('reset_form_text');
      default: return 'Enter your Credentials to access your account';
    }
  };

  const slots = styles();


  return (
    <div className={slots.base()}>
      <Image
        src='/image/back/FeedbackForm.jpg'
        width={1920}
        height={826}
        alt='FeedbackForm'
        className={slots.back()}
      />
      <div className={slots.wrap()}>
        <div className={slots.wrapForm()}>
          <div>
            <h2 className={slots.title()}>{getTitle()}</h2>
            <div className={slots.description()}>
              {getDescription()}
            </div>
          </div>

          <div className={slots.formContainer()}>
            {renderForm()}
          </div>
        </div>
      </div>
    </div>
  );
}
