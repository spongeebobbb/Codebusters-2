import apiClient from './apiClient';

/**
 * Logs in a user.
 * @param {object} credentials - { email, password }
 * @returns The backend response, which includes the token and user data.
 */
export const login = async (credentials) => {
  const { data } = await apiClient.post('/auth/login', credentials);
  return data;
};

/**
 * Registers a new user.
 * @param {object} userData - { name, email, password }
 * @returns The backend response.
 */
export const register = async (userData) => {
  const { data } = await apiClient.post('/auth/register', userData);
  return data;
};

/**
 * Fetches the profile of the currently logged-in user.
 * @returns The backend response with user data.
 */
export const getProfile = async () => {
  const { data } = await apiClient.get('/auth/profile');
  return data;
};