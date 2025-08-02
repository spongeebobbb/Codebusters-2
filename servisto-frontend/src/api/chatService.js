import apiClient from './apiClient';

/**
 * Fetches all conversations for the currently logged-in user.
 * Corresponds to GET /api/chat/my-conversations
 * @returns {Promise<Array>} A list of the user's conversations.
 */
export const getMyConversations = async () => {
  const { data } = await apiClient.get('/chat/my-conversations');
  return data.data.conversations;
};

/**
 * Fetches all messages for a specific conversation.
 * Corresponds to GET /api/chat/conversations/:conversationId/messages
 * @param {string} conversationId - The ID of the conversation.
 * @returns {Promise<Array>} A list of messages.
 */
export const getMessagesForConversation = async (conversationId) => {
  const { data } = await apiClient.get(`/chat/conversations/${conversationId}/messages`);
  return data.data.messages;
};

/**
 * Sends a new message to a conversation.
 * Corresponds to POST /api/chat/conversations/:conversationId/messages
 * @param {string} conversationId - The ID of the conversation.
 * @param {string} content - The text content of the message.
 * @returns {Promise<object>} The new message object created by the backend.
 */
export const sendMessage = async (conversationId, content) => {
  const { data } = await apiClient.post(`/chat/conversations/${conversationId}/messages`, { content });
  return data.data.message;
};