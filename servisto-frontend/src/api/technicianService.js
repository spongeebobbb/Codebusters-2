import apiClient from './apiClient';

/**
 * Fetches all jobs assigned to the currently logged-in technician.
 * Corresponds to GET /api/technicians/my-jobs
 * @returns {Promise<Array>} A list of the technician's assigned jobs.
 */
export const getMyAssignedJobs = async () => {
  const { data } = await apiClient.get('/technicians/my-jobs');
  return data.data.jobs;
};

/**
 * Updates the status of a specific job.
 * Corresponds to PATCH /api/technicians/my-jobs/:id/status
 * @param {string} jobId - The ID of the service request to update.
 * @param {string} status - The new status for the job.
 * @returns {Promise<object>} The updated service request object.
 */
export const updateJobStatus = async (jobId, status) => {
  const { data } = await apiClient.patch(`/technicians/my-jobs/${jobId}/status`, { status });
  return data.data.serviceRequest;
};