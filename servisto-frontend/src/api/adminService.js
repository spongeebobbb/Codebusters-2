import apiClient from './apiClient';

// --- Dashboard Functions ---
export const getDashboardStats = async () => {
  const { data } = await apiClient.get('/admin/dashboard');
  return data.data.stats;
};
export const getAnalytics = async () => {
  const { data } = await apiClient.get('/admin/analytics');
  return data.data.analytics;
};

// --- Technician Management Functions ---
export const getAllTechnicians = async () => {
  const { data } = await apiClient.get('/admin/technicians');
  return data.data.technicians;
};
export const createTechnician = async (technicianData) => {
  const { data } = await apiClient.post('/admin/technicians', technicianData);
  return data.data.technician;
};
export const updateTechnician = async (id, updateData) => {
  const { data } = await apiClient.patch(`/admin/technicians/${id}`, updateData);
  return data.data.technician;
};
export const deleteTechnician = async (id) => {
  await apiClient.delete(`/admin/technicians/${id}`);
};

// --- User Management Functions ---
export const getAllUsers = async () => {
  const { data } = await apiClient.get('/admin/users');
  return data.data.users;
};
export const updateUser = async (id, updateData) => {
  const { data } = await apiClient.patch(`/admin/users/${id}`, updateData);
  return data.data.user;
};
export const deleteUser = async (id) => {
  await apiClient.delete(`/admin/users/${id}`);
};

// --- NEW Service Request Management Functions ---

/**
 * Fetches all service requests for the admin view.
 * @returns {Promise<Array>} A list of all service requests.
 */
export const getAllServiceRequests = async () => {
  const { data } = await apiClient.get('/admin/service-requests');
  return data.data.serviceRequests;
};

/**
 * Updates a service request (e.g., change status, re-assign technician).
 * @param {string} id - The ID of the service request to update.
 * @param {object} updateData - The data to update.
 * @returns {Promise<object>} The updated service request object.
 */
export const updateServiceRequest = async (id, updateData) => {
  const { data } = await apiClient.patch(`/admin/service-requests/${id}`, updateData);
  return data.data.serviceRequest;
};

/**
 * Deletes a service request from the system.
 * @param {string} id - The ID of the service request to delete.
 * @returns {Promise<void>}
 */
export const deleteServiceRequest = async (id) => {
  await apiClient.delete(`/admin/service-requests/${id}`);
};