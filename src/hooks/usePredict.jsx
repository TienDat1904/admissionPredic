import { useState } from 'react';
import { predict, getUniversities, uploadTranscript } from '../services/aiService';

export const usePredict = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const universities = getUniversities();
  const universitiesMap = universities.reduce((acc, uni) => {
    acc[uni.name] = uni;
    return acc;
  }, {});

  const makePrediction = async (score, gpa, targetUniversity) => {
    setLoading(true);
    setError('');
    try {
      const prediction = await predict({ score, gpa, targetUniversity });
      setResult({
        ...prediction,
        score,
        gpa,
        targetUniversity,
        createdAt: new Date().toISOString()
      });
    } catch (err) {
      setError(err.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  const uploadTranscriptFile = async (file) => {
    setUploading(true);
    setError('');
    try {
      const uploadResult = await uploadTranscript(file);
      return uploadResult;
    } catch (err) {
      setError(err.message || 'Transcript upload failed');
      return null;
    } finally {
      setUploading(false);
    }
  };

  const clearPrediction = () => {
    setResult(null);
    setError('');
  };

  return {
    result,
    loading,
    uploading,
    error,
    makePrediction,
    uploadTranscriptFile,
    clearPrediction,
    universities,
    universitiesMap
  };
};

