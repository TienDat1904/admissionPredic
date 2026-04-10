const ResultCard = ({ probability, statusLabel, message, children }) => {
  return (
    <div className="result-card">
      <h3>Prediction Result</h3>
      {typeof probability === 'number' && (
        <p className="result-probability">{probability}%</p>
      )}
      {statusLabel && <p className="result-status-label">Status: {statusLabel}</p>}
      {message && <p className="result-message">{message}</p>}
      {children}
    </div>
  );
};

export default ResultCard;

