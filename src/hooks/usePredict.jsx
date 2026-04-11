import { useCallback, useEffect, useMemo, useState } from 'react';
import { predict, fetchUniversities, uploadTranscript } from '../services/aiService';

export const usePredict = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [universities, setUniversities] = useState([]);
  const [universitiesLoading, setUniversitiesLoading] = useState(true);
  const [universitiesError, setUniversitiesError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setUniversitiesLoading(true);
      setUniversitiesError('');
      try {
        const list = await fetchUniversities();
        if (!cancelled) {
          setUniversities(list);
        }
      } catch (err) {
        if (!cancelled) {
          const msg = err.response?.data?.message || err.message || 'Failed to load universities';
          setUniversitiesError(msg);
          setUniversities([]);
        }
      } finally {
        if (!cancelled) {
          setUniversitiesLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const universitiesMap = useMemo(
    () =>
      universities.reduce((acc, uni) => {
        acc[uni.name] = uni;
        return acc;
      }, {}),
    [universities]
  );

  const makePrediction = useCallback(
    async (score, gpa, targetUniversity, file = null) => {
      setLoading(true);
      setError('');
      try {
        const prediction = await predict({ score, gpa, targetUniversity, file }, universities);
        setResult({
          ...prediction,
          score,
          gpa,
          targetUniversity,
          createdAt: new Date().toISOString(),
        });
      } catch (err) {
        const msg =
          err.response?.data?.message || err.response?.data?.error || err.message || 'Prediction failed';
        setError(typeof msg === 'string' ? msg : 'Prediction failed');
      } finally {
        setLoading(false);
      }
    },
    [universities]
  );

  const uploadTranscriptFile = async (file) => {
    setUploading(true);
    setError('');
    try {
      return await uploadTranscript(file);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Transcript upload failed';
      setError(msg);
      return null;
    } finally {
      setUploading(false);
    }
  };

  const clearPrediction = () => {
    setResult(null);
    setError('');
    setUniversitiesError('');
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
    universitiesMap,
    universitiesLoading,
    universitiesError,
  };
};
