import { cookies } from 'next/headers';
import type { AxiosResponse } from 'axios';
import { api } from './api';
import type { Note } from '@/types/note';
import type { User } from '@/types/user';
import type { FetchNotesParams, FetchNotesResponse } from './clientApi';

interface SessionResponse {
  success: boolean;
}

const getCookieHeader = async () => {
  const cookieStore = await cookies();
  return cookieStore.toString();
};

export const fetchNotesServer = async (params: FetchNotesParams): Promise<FetchNotesResponse> => {
  const cookie = await getCookieHeader();

  const response = await api.get<FetchNotesResponse>('/notes', {
    params,
    headers: {
      Cookie: cookie,
    },
  });

  return response.data;
};

export const fetchNoteByIdServer = async (id: string): Promise<Note> => {
  const cookie = await getCookieHeader();

  const response = await api.get<Note>(`/notes/${id}`, {
    headers: {
      Cookie: cookie,
    },
  });

  return response.data;
};

export const getServerMe = async (): Promise<User> => {
  const cookie = await getCookieHeader();

  const response = await api.get<User>('/users/me', {
    headers: {
      Cookie: cookie,
    },
  });

  return response.data;
};

export const checkServerSession = async (): Promise<AxiosResponse<SessionResponse>> => {
  const cookie = await getCookieHeader();

  const response = await api.get<SessionResponse>('/auth/session', {
    headers: {
      Cookie: cookie,
    },
  });

  return response;
};
