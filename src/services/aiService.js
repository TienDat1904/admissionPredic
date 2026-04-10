import { predictAdmission, universities, uploadTranscriptImage } from './mockApi.js';

export const predict = predictAdmission;
export const getUniversities = () => universities;
export const uploadTranscript = uploadTranscriptImage;

// Optional: Enhanced prediction with more factors (placeholder for future ML)
export const advancedPredict = async (data) => {
  // Could integrate real AI later
  return predictAdmission(data);
};

