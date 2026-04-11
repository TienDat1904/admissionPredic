import { fetchUniversities, uploadTranscriptImage, postAdmissionPrediction } from './api.js';

export { fetchUniversities, uploadTranscriptImage, postAdmissionPrediction };

export const uploadTranscript = uploadTranscriptImage;

/**
 * @param {{ score: number, gpa: number, targetUniversity: string, file?: File | null }} data
 * @param {Array<{ name: string }>} universitiesList
 */
export async function predict(data, universitiesList) {
  const { score, gpa, targetUniversity, file } = data;

  const selectedUniversity = universitiesList.find((uni) => uni.name === targetUniversity);
  if (!selectedUniversity) {
    throw new Error('Please select a valid university');
  }

  if (Number.isNaN(score) || Number.isNaN(gpa)) {
    throw new Error('Please enter valid numbers for exam and transcript scores');
  }

  if (score < 0 || score > 30 || gpa < 0 || gpa > 10) {
    throw new Error('Invalid input ranges');
  }

  const apiResponse = await postAdmissionPrediction(
    {
      universityName: targetUniversity,
      examScore: score,
      transcriptScore: gpa,
    },
    file ?? null
  );

  if (!Number.isFinite(apiResponse.percentage)) {
    throw new Error('Invalid response from admission prediction service');
  }

  const probability = Math.round(apiResponse.percentage);

  return {
    probability,
    message: apiResponse.feedback,
    strengths: apiResponse.strengths,
    weaknesses: apiResponse.weaknesses,
    cutoffScore: selectedUniversity.cutoff_score,
    requiredTranscriptScore: selectedUniversity.required_transcript_score,
  };
}

export const advancedPredict = predict;
