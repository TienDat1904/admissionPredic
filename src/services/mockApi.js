import api from './api.js';

// Mock delays for realism
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock auth responses
export const login = async (email, password) => {
  await delay(1000);
  if (!email || !password) throw new Error('Missing credentials');
  return {
    id: Date.now(),
    email,
    name: email.split('@')[0],
    token: 'mock-jwt-token'
  };
};

export const register = async (email, password) => {
  await delay(1200);
  if (password.length < 6) throw new Error('Password too short');
  return {
    id: Date.now() + 1,
    email,
    name: email.split('@')[0],
    token: 'mock-jwt-token-register'
  };
};

export const universities = [
  {
    name: 'Đại học Bách Khoa TP.HCM',
    cutoff_score: 27.6,
    required_transcript_score: 8.9
  },
  {
    name: 'UEH',
    cutoff_score: 26.2,
    required_transcript_score: 8.4
  },
  {
    name: 'FTU',
    cutoff_score: 27.1,
    required_transcript_score: 8.7
  },
  {
    name: 'UIT',
    cutoff_score: 25.8,
    required_transcript_score: 8.2
  },
  {
    name: 'HCMUS',
    cutoff_score: 26.8,
    required_transcript_score: 8.6
  }
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const getProbabilityMessage = (probability, examScore, cutoffScore) => {
  if (probability >= 70) {
    return examScore >= cutoffScore
      ? 'Strong profile and above cutoff score. Admission chance is high.'
      : 'Your profile is very competitive. Admission chance is still high.';
  }

  if (probability >= 40) {
    return 'You are close to the target. Improve exam/transcript score to boost admission probability.';
  }

  return 'Current profile is below target requirement. Consider backup options or improving scores.';
};

export const predictAdmission = async (data) => {
  await delay(2000);
  const { score, gpa, targetUniversity } = data;
  const selectedUniversity = universities.find((uni) => uni.name === targetUniversity);

  if (!selectedUniversity) {
    throw new Error('Please select a valid university');
  }

  if (score < 0 || score > 30 || gpa < 0 || gpa > 10) {
    throw new Error('Invalid input ranges');
  }

  const scoreRatio = score / selectedUniversity.cutoff_score;
  const transcriptRatio = gpa / selectedUniversity.required_transcript_score;

  const weightedProbability = (scoreRatio * 0.7 + transcriptRatio * 0.3) * 100;
  const probability = Math.round(clamp(weightedProbability, 5, 95));
  const message = getProbabilityMessage(probability, score, selectedUniversity.cutoff_score);

  return {
    probability,
    message,
    cutoffScore: selectedUniversity.cutoff_score,
    requiredTranscriptScore: selectedUniversity.required_transcript_score
  };
};

export const uploadTranscriptImage = async (file) => {
  await delay(1200);

  if (!file) {
    throw new Error('No transcript image selected');
  }

  const formData = new FormData();
  formData.append('transcript', file);

  // This call is intentionally best-effort in mock mode.
  // If no real endpoint exists, we still return a mocked extracted score.
  try {
    await api.post('/transcript/extract', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  } catch (error) {
    // Ignore API failures for mock extraction fallback.
  }

  const mockTranscriptScore = 7.5 + Math.random() * 2.3;
  return { transcriptScore: Number(mockTranscriptScore.toFixed(1)) };
};

