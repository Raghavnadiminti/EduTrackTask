const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(url, config);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }

  return data;
}

export const studentApi = {
  getAll: (params = {}) => {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.class && params.class !== 'All') query.append('class', params.class);
    if (params.stream && params.stream !== 'All') query.append('stream', params.stream);
    const qs = query.toString();
    return request(`/students${qs ? `?${qs}` : ''}`);
  },

  getById: (id) => request(`/students/${id}`),

  create: (studentData) =>
    request('/students', {
      method: 'POST',
      body: JSON.stringify(studentData),
    }),

  update: (id, studentData) =>
    request(`/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(studentData),
    }),

  remove: (id) =>
    request(`/students/${id}`, {
      method: 'DELETE',
    }),
};
