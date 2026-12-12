import {
  projects as staticProjects,
  experience as staticExperience,
  skillGroups as staticSkills,
  education as staticEducation,
  certifications as staticCerts,
} from '../data/content.js';

const BASE = (
  import.meta.env.VITE_API_URL || '/api'
).replace(/\/+$/, '');

async function request(path, { fallback = null, method = 'GET', body } = {}) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json?.success) {
      throw new Error(json?.error?.message || `Request failed (${res.status})`);
    }
    return { data: json.data, source: 'api' };
  } catch (err) {
    if (fallback !== null && method === 'GET') {
      return { data: fallback, source: 'static', error: err.message };
    }
    throw err;
  }
}

export const api = {
  projects: () => request('/projects', { fallback: staticProjects }),
  project: (slug) => request(`/projects/${slug}`, { fallback: null }),
  experience: () => request('/experience', { fallback: staticExperience }),
  skills: () => request('/skills', { fallback: staticSkills }),
  education: () => request('/education', { fallback: staticEducation }),
  certifications: () => request('/certifications', { fallback: staticCerts }),
  contact: (payload) => request('/contact', { method: 'POST', body: payload }),
};

export const isApiError = (payload) => payload?.source === 'static' && !!payload.error;
