import React from 'react';
import Input from './Input';
import Select from './Select';

const ScoreForm = ({
  data,
  onChange,
  universities,
  selectedUniversityData,
  onTranscriptImageChange,
  transcriptPreview,
  uploading
}) => {
  const cutoffText = selectedUniversityData
    ? `Cutoff score: ${selectedUniversityData.cutoff_score} | Required transcript: ${selectedUniversityData.required_transcript_score}`
    : 'Select a university to view cutoff score.';

  return (
    <div className="score-form">
      <Select
        name="targetUniversity"
        value={data.targetUniversity}
        onChange={onChange}
        options={(universities || []).map((uni) => uni.name)}
        required
      />
      <p className="cutoff-info">{cutoffText}</p>
      <Input
        type="number"
        name="score"
        placeholder="Exam score (0-30)"
        value={data.score}
        onChange={onChange}
        min="0"
        max="30"
        step="0.1"
        required
      />
      <Input
        type="number"
        name="gpa"
        placeholder="Transcript score (0-10)"
        value={data.gpa}
        onChange={onChange}
        min="0"
        max="10"
        step="0.1"
        required
      />
      <div className="upload-section">
        <label htmlFor="transcriptImage">Upload transcript image</label>
        <Input
          id="transcriptImage"
          type="file"
          name="transcriptImage"
          accept="image/*"
          onChange={onTranscriptImageChange}
        />
        {uploading && <p className="uploading-note">Extracting transcript score...</p>}
        {transcriptPreview && (
          <img src={transcriptPreview} alt="Transcript preview" className="transcript-preview" />
        )}
      </div>
    </div>
  );
};

export default ScoreForm;

