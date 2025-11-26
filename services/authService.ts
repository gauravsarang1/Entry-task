import { LoginResponse, LoginError } from '../types';

const API_URL = 'https://reqres.in/api';

export const loginUser = async (email: string, password: string): Promise<LoginResponse> => {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errorData = data as LoginError;
      throw new Error(errorData.error || 'Login failed');
    }

    return data as LoginResponse;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('An unexpected error occurred');
  }
};

export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem('token');
};

export const logoutUser = (): void => {
  localStorage.removeItem('token');
};
