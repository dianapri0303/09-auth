'use client';

import css from './ProfilePage.module.css';
import Image from 'next/image';
import Link from 'next/link';

import { useAuthStore } from '@/lib/store/authStore';

export default function ProfilePage() {
  const user = useAuthStore(state => state.user);

  if (!user) return null;

  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <div className={css.header}>
          <h1 className={css.formTitle}>Profile</h1>

          <Link href="/profile/edit" className={css.editProfileButton}>
            Edit profile
          </Link>
        </div>

        <div className={css.avatarWrapper}>
          <Image
            src={user.avatar || '/default-avatar.png'}
            alt="User avatar"
            width={120}
            height={120}
            className={css.avatar}
          />
        </div>

        <div className={css.profileInfo}>
          <div className={css.usernameWrapper}>
            <p>Username:</p>
            <p>{user.username || '—'}</p>
          </div>

          <p>Email: {user.email}</p>
        </div>
      </div>
    </main>
  );
}
