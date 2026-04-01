'use client';

import { useRouter } from 'next/navigation';
import css from './SignUpPage.module.css';
import { useState } from 'react';
import { getMe, register } from '@/lib/api/clientApi';
import type { RegisterData } from '@/lib/api/clientApi';
import { AxiosError } from 'axios';
import { useAuthStore } from '@/lib/store/authStore';

type ErrorResponse = {
  error?: string;
  message?: string;
};

export default function SignUpPage() {
  const router = useRouter();
  const setUser = useAuthStore(state => state.setUser);
  const [error, setError] = useState('');

  const onSubmit = async (formData: FormData) => {
    setError('');

    try {
      const raw = Object.fromEntries(formData.entries());

      const data: RegisterData = {
        email: String(raw.email),
        password: String(raw.password),
      };

      await register(data);

      const user = await getMe();
      setUser(user);

      router.replace('/profile');
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;

      setError(
        axiosError.response?.data?.error ??
          axiosError.response?.data?.message ??
          axiosError.message ??
          'Registration failed. Please try again.'
      );
    }
  };

  return (
    <main className={css.mainContent}>
      <form className={css.form} action={onSubmit}>
        <h1 className={css.formTitle}>Create account</h1>

        <div className={css.formGroup}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" className={css.input} required />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" className={css.input} required />
        </div>

        <div className={css.actions}>
          <button type="submit" className={css.submitButton}>
            Sign up
          </button>
        </div>

        {error && <p className={css.error}>{error}</p>}
      </form>
    </main>
  );
}
