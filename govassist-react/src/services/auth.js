
const API_URL = 'http://127.0.0.1:8000';

// Get authenticated user's profile
export async function getCurrentUser() {

  const token = sessionStorage.getItem('access_token');

  if (!token) {
    throw new Error('User is not authenticated');
  }

  const response = await fetch(
    `${API_URL}/api/v1/users/me`,
    {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }
  );

  if (!response.ok) {
    throw new Error('Authentication failed');
  }

  return await response.json();
}
