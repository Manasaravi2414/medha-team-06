const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options,
    body: options.body && typeof options.body !== "string" ? JSON.stringify(options.body) : options.body
  });

  const responseText = await response.text();
  let data = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = responseText;
    }
  }

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed with status ${response.status}`);
    error.response = {
      status: response.status,
      data
    };
    throw error;
  }

  return {
    data,
    status: response.status
  };
}

async function postWithFallback(paths, body, options = {}) {
  const endpointPaths = Array.isArray(paths) ? paths : [paths];
  let lastError;

  for (const path of endpointPaths) {
    try {
      return await request(path, { ...options, method: "POST", body });
    } catch (error) {
      lastError = error;

      if (error.response?.status !== 404 || path === endpointPaths[endpointPaths.length - 1]) {
        throw error;
      }
    }
  }

  throw lastError;
}

const API = {
  get: (path, options = {}) => request(path, { ...options, method: "GET" }),
  post: (path, body, options = {}) => request(path, { ...options, method: "POST", body }),
  postWithFallback,
  put: (path, body, options = {}) => request(path, { ...options, method: "PUT", body }),
  patch: (path, body, options = {}) => request(path, { ...options, method: "PATCH", body }),
  delete: (path, options = {}) => request(path, { ...options, method: "DELETE" })
};

export default API;