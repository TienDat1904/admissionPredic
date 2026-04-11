import { fetchUniversities, uploadTranscriptImage } from './api.js';

export { fetchUniversities, uploadTranscriptImage };

export const uploadTranscript = uploadTranscriptImage;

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

/**
 * Client-side admission estimate using scores from `fetchUniversities()`.
 * @param {{ score: number, gpa: number, targetUniversity: string }} data
 * @param {Array<{ name: string, cutoff_score: number | null, required_transcript_score: number | null }>} universitiesList
 */
export async function predict(data, universitiesList) {
  const { score, gpa, targetUniversity } = data;
  const selectedUniversity = universitiesList.find((uni) => uni.name === targetUniversity);

  if (!selectedUniversity) {
    throw new Error('Please select a valid university');
  }
  const cutoff = selectedUniversity.cutoff_score;
  const requiredTranscript = selectedUniversity.required_transcript_score;
  if (cutoff == null || cutoff <= 0 || requiredTranscript == null || requiredTranscript <= 0) {
    throw new Error('University cutoff or transcript requirement is missing from the API data');
  }

  if (score < 0 || score > 30 || gpa < 0 || gpa > 10) {
    throw new Error('Invalid input ranges');
  }

  const scoreRatio = score / cutoff;
  const transcriptRatio = gpa / requiredTranscript;
  const weightedProbability = (scoreRatio * 0.7 + transcriptRatio * 0.3) * 100;
  const probability = Math.round(clamp(weightedProbability, 5, 95));
  const message = getProbabilityMessage(probability, score, cutoff);

  return {
    probability,
    message,
    cutoffScore: cutoff,
    requiredTranscriptScore: requiredTranscript,
  };
}

export const advancedPredict = predict;
