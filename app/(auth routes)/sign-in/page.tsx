'use client';

import { useRouter } from 'next/navigation';
import css from './SignInPage.module.css';
import { useState } from 'react';
import { getMe, login } from '@/lib/api/clientApi';
import type { AuthCredentials } from '@/lib/api/clientApi';
import { AxiosError } from 'axios';
import { useAuthStore } from '@/lib/store/authStore';

type ErrorResponse = {
  error?: string;
  message?: string;
};

export default function SignInPage() {
  const router = useRouter();
  const setUser = useAuthStore(state => state.setUser);
  const [error, setError] = useState('');

  const onSubmit = async (formData: FormData) => {
    setError('');

    try {
      const rawData = Object.fromEntries(formData.entries());

      const formDataObj: AuthCredentials = {
        email: String(rawData.email),
        password: String(rawData.password),
      };

      await login(formDataObj);

      const user = await getMe();
      setUser(user);

      router.replace('/profile');
    } catch (error) {
      const axiosError = error as AxiosError<ErrorResponse>;

      setError(
        axiosError.response?.data?.error ??
          axiosError.response?.data?.message ??
          axiosError.message ??
          'Login failed. Please try again.'
      );
    }
  };

  return (
    <main className={css.mainContent}>
      <form className={css.form} action={onSubmit}>
        <h1 className={css.formTitle}>Sign in</h1>

        <div className={css.formGroup}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" className={css.input} required />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" className={css.input} required />
        </div>

        <div className={css.actions}>
          <button type="submit" className={css.submitButton}>
            Log in
          </button>
        </div>

        {error && <p className={css.error}>{error}</p>}
      </form>
    </main>
  );
}
