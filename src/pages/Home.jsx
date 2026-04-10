import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';

import Card from '../components/Card';
import Loader from '../components/Loader';
import '../pages/Home.css';

const Home = () => {
  const { user, loading } = useAuth();

  if (loading) return <Loader />;

  // Dummy stats (could fetch real later)
  const stats = {
    totalUnis: 3,
    avgScore: 27.9,
    predictions: 42
  };

  return (
    <div className="home-dashboard">
      <div className="hero-section">
        <h1>Welcome back, {user?.name}!</h1>
        <p>Predict your university admission chances with AI-powered analysis</p>
      </div>
      <div className="stats-grid">
        <Card>
          <h3>{stats.totalUnis}+</h3>
          <p>Universities</p>
        </Card>
        <Card>
          <h3>{stats.avgScore}</h3>
          <p>Avg Admission Score</p>
        </Card>
        <Card>
          <h3>{stats.predictions}</h3>
          <p>Your Predictions</p>
        </Card>
      </div>
      <div className="cta-section">
        <Link to="/predict" className="cta-primary">Make Prediction Now →</Link>
        <Link to="/profile" className="cta-secondary">View Profile</Link>
      </div>
    </div>
  );
};

export default Home;

