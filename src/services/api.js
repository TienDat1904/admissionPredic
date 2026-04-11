import axios from 'axios';

/** Override in `.env`: VITE_API_BASE_URL=http://192.168.100.23:8080/api */
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://192.168.100.23:8080/api';

const api = axios.create({
  baseURL: BASE_URL.replace(/\/$/, ''),
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const user = localStorage.getItem('user');
  if (user) {
    try {
      const parsedUser = JSON.parse(user);
      if (parsedUser?.token) {
        config.headers.Authorization = `Bearer ${parsedUser.token}`;
      } else if (parsedUser?.id != null) {
        config.headers.Authorization = `Bearer ${parsedUser.id}`;
      }
    } catch {
      localStorage.removeItem('user');
    }
  }
  return config;
});

/**
 * Normalizes one university record from the API into the shape used by the UI.
 * Adjust field names here if your backend uses different JSON keys.
 */
function mapUniversityRecord(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const name = raw.name ?? raw.universityName ?? raw.title ?? '';
  if (!String(name).trim()) return null;

  const cutoff_score = raw.cutoff_score ?? raw.cutoffScore ?? raw.cutOffScore;
  const required_transcript_score =
    raw.required_transcript_score ?? raw.requiredTranscriptScore ?? raw.requiredTranscript;

  return {
    name: String(name).trim(),
    cutoff_score: cutoff_score != null ? Number(cutoff_score) : null,
    required_transcript_score: required_transcript_score != null ? Number(required_transcript_score) : null,
  };
}

function unwrapList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.results)) return data.results;
  return [];
}

/**
 * Fetches universities from GET /university.
 * Returns the parsed list from `response.data` (via Axios).
 */
export async function fetchUniversities() {
  const { data } = await api.get('/university');
  const rawList = unwrapList(data);
  return rawList.map(mapUniversityRecord).filter(Boolean);
}

/**
 * Uploads a transcript image for score extraction (POST /transcript/extract).
 * Tweak the path or `FormData` field name to match your backend.
 */
export async function uploadTranscriptImage(file) {
  if (!file) {
    throw new Error('No transcript image selected');
  }
  const formData = new FormData();
  formData.append('transcript', file);
  const { data } = await api.post('/transcript/extract', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  const transcriptScore =
    data?.transcriptScore ?? data?.transcript_score ?? data?.score ?? data?.gpa ?? data?.data?.transcriptScore;
  if (transcriptScore == null || Number.isNaN(Number(transcriptScore))) {
    throw new Error('Server did not return a transcript score');
  }
  return { transcriptScore: Number(Number(transcriptScore).toFixed(1)) };
}

export default api;
