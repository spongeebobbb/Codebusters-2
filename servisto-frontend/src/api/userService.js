import apiClient from './apiClient';

/**
 * Fetches all service requests for the currently logged-in user.
 * Corresponds to GET /api/service-requests/my-requests
 * @returns {Promise<Array>} A list of the user's service requests.
 */
export const getMyServiceRequests = async () => {
  const { data } = await apiClient.get('/service-requests/my-requests');
  return data.data.serviceRequests;
};

/**
 * Creates a new service request. This is a multi-part form data request.
 * Corresponds to POST /api/service-requests
 * @param {FormData} formData - The form data, including the image file.
 * @returns {Promise<object>} The newly created service request object.
 */
export const createServiceRequest = async (formData) => {
  const { data } = await apiClient.post('/service-requests', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return data.data.serviceRequest;
};

// --- NEW Profile Management Functions ---

/**
 * Fetches the profile of the currently logged-in user.
 * Corresponds to GET /api/users/me
 * @returns {Promise<object>} The user object.
 */
export const getMyProfile = async () => {
  const { data } = await apiClient.get('/users/me');
  return data.data;
};

/**
 * Updates the profile of the currently logged-in user.
 * Corresponds to PATCH /api/users/update-me
 * @param {object} updateData - The data to update (e.g., name, phoneNumber).
 * @returns {Promise<object>} The updated user object.
 */
export const updateMyProfile = async (updateData) => {
  const { data } = await apiClient.patch('/users/update-me', updateData);
  return data.data;
};