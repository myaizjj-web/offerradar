import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import CVUploader from '../components/CVUploader';

const CVProfile = () => {
  const [savedPrefs, setSavedPrefs] = useState(
    () => localStorage.getItem('user_cv_preferences') || ''
  );

  const handlePreferencesSaved = (prefs) => {
    setSavedPrefs(prefs);
    localStorage.setItem('user_cv_preferences', prefs);
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <header style={{ marginBottom: '2rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.875rem', fontWeight: '700' }}>My CV & Profile</h2>
          <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-secondary)' }}>Upload your intel so the Agent can calibrate the radar.</p>
        </header>

        <div className="layout-grid">
          <div>
            <CVUploader onPreferencesSaved={handlePreferencesSaved} defaultPrefs={savedPrefs} />
          </div>
          
          <div>
            {savedPrefs ? (
              <div className="glass-panel" style={{ padding: '1.5rem', animation: 'fadeIn 0.3s ease-in-out' }}>
                <h3 style={{ color: 'var(--accent-agent)', marginTop: 0 }}>AI Diagnosis Report</h3>
                <p style={{ fontSize: '0.875rem', lineHeight: '1.6', color: 'var(--text-primary)' }}>
                  <strong>Current Parameters:</strong><br/>
                  {savedPrefs}
                </p>
                <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderLeft: '3px solid var(--accent-agent)', borderRadius: '4px' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-agent)' }}>Suggestions for Improvement</h4>
                  <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    <li>Your requirements are specific. This is good for filtering out noise.</li>
                    <li>Consider adding specific tech stack keywords to improve the Deep Scan matching accuracy.</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                Waiting for profile data to generate diagnosis...
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CVProfile;
