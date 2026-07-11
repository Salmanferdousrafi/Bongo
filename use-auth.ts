'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi, userApi } from '@/lib/api';
import { useAuthStore } from '@/store/auth-store';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export function useAuth() {
  const router = useRouter();
  const { user, isAuthenticated, login, logout } = useAuthStore();

  const { isLoading } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const { data } = await authApi.me();
      useAuthStore.getState().setUser(data.user);
      return data.user;
    },
    enabled: isAuthenticated && !user,
    retry: false,
  });

  return { user, isAuthenticated, isLoading };
}

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (response) => {
      const { user, token } = response.data;
      useAuthStore.getState().login(user, token);
      queryClient.setQueryData(['auth', 'me'], user);
      toast.success('Welcome back!');
      router.push('/');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Login failed');
    },
  });
}

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (response) => {
      const { user, token } = response.data;
      useAuthStore.getState().login(user, token);
      toast.success('Account created successfully!');
      router.push('/');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Registration failed');
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      useAuthStore.getState().logout();
      queryClient.clear();
      toast.success('Logged out successfully');
      router.push('/login');
    },
  });
}
