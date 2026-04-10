import React, { useEffect, useState } from 'react';
import { usePredict } from '../hooks/usePredict.jsx';

import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import Card from '../components/Card';
import ScoreForm from '../components/ScoreForm';
import ResultCard from '../components/ResultCard';
import ProbabilityBar from '../components/ProbabilityBar';
import ResultStatus from '../components/ResultStatus';
import '../pages/Prediction.css';

const Prediction = () => {
  const [formData, setFormData] = useState({ score: '', gpa: '', targetUniversity: '' });
  const [transcriptPreview, setTranscriptPreview] = useState('');
  const { result, loading, uploading, error, makePrediction, uploadTranscriptFile, clearPrediction, universities, universitiesMap } = usePredict();

  const selectedUniversityData = universitiesMap[formData.targetUniversity];

  const handleSubmit = (e) => {
    e.preventDefault();
    makePrediction(parseFloat(formData.score), parseFloat(formData.gpa), formData.targetUniversity);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTranscriptImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setTranscriptPreview(URL.createObjectURL(file));
    const uploadResult = await uploadTranscriptFile(file);
    if (uploadResult?.transcriptScore) {
      setFormData((prev) => ({ ...prev, gpa: String(uploadResult.transcriptScore) }));
    }
  };

  const statusLabel = result
    ? result.probability >= 70
      ? 'High'
      : result.probability >= 40
        ? 'Medium'
        : 'Low'
    : '';

  useEffect(() => {
    return () => {
      if (transcriptPreview) {
        URL.revokeObjectURL(transcriptPreview);
      }
    };
  }, [transcriptPreview]);

  return (
    <div className="prediction-page">
      <div className="page-header">
        <h1>Admission Prediction</h1>
        <p>Select university, enter scores, and estimate admission probability</p>
      </div>
      
      <div className="prediction-content">
        <Card className="form-card">
          <ErrorMessage message={error} onClose={() => clearPrediction()} />
          <form onSubmit={handleSubmit}>
            <ScoreForm
              data={formData}
              onChange={handleChange}
              universities={universities}
              selectedUniversityData={selectedUniversityData}
              onTranscriptImageChange={handleTranscriptImageChange}
              transcriptPreview={transcriptPreview}
              uploading={uploading}
            />
            <button type="submit" disabled={loading || uploading} className="predict-btn">
              {loading ? <Loader message="Predicting..." /> : 'Predict Admission'}
            </button>
            {result && (
              <button
                type="button"
                onClick={() => {
                  clearPrediction();
                  setTranscriptPreview('');
                }}
                className="clear-btn"
              >
                New Prediction
              </button>
            )}
          </form>
        </Card>

        {result && (
          <div className="result-section">
            <ResultCard
              probability={result.probability}
              statusLabel={statusLabel}
              message={result.message}
            >
              <ProbabilityBar probability={result.probability} />
              <ResultStatus probability={result.probability} />
              <p className="result-detail">
                Target: {result.targetUniversity} | Cutoff: {result.cutoffScore} | Required transcript: {result.requiredTranscriptScore}
              </p>
            </ResultCard>
          </div>
        )}
      </div>
    </div>
  );
};

export default Prediction;