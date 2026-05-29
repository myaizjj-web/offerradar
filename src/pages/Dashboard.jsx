import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import JobSearch from '../components/JobSearch';
import JobCard from '../components/JobCard';
import { searchJobs, reScoreJobs } from '../services/mockApi';

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchJobs = useCallback(async (searchParams = {}) => {
    setLoading(true);
    const results = await searchJobs(searchParams.query, searchParams.location);

    // Check if there is an uploaded CV profile in localStorage
    const savedCV = localStorage.getItem('user_cv_preferences');
    if (savedCV) {
      const rescoredResults = await reScoreJobs(results, savedCV);
      setJobs(rescoredResults);
    } else {
      setJobs(results);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // Initial load: kick off the (mock) job fetch once on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional data fetch on mount
    fetchJobs();
  }, [fetchJobs]);

  const handleJobClick = (job) => {
    navigate(`/tutor/${job.id}`, { state: { job } });
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <header style={{ marginBottom: '2rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.875rem', fontWeight: '700' }}>Agent Dashboard</h2>
          <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-secondary)' }}>Welcome back. Ready to hack the job market?</p>
        </header>

        <JobSearch onSearch={fetchJobs} />

        <div className="layout-grid" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
          {/* Main Feed Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-secondary)' }}>
                {loading ? 'Scanning Data Streams...' : 'Scan Complete.'}
              </span>
              {!loading && (
                <span style={{ color: 'var(--accent-agent)', fontSize: '0.875rem', fontWeight: '600' }}>
                  {jobs.length} Intel Records Found
                </span>
              )}
            </div>
            
            {loading ? (
              <div style={styles.loadingState}>Connecting to external databases...</div>
            ) : jobs.length === 0 ? (
              <div style={styles.emptyState}>No matches found. Try widening your parameters.</div>
            ) : (
              jobs.map(job => (
                <JobCard 
                  key={job.id} 
                  job={job} 
                  onClick={() => handleJobClick(job)} 
                />
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const styles = {
  loadingState: {
    padding: '3rem',
    textAlign: 'center',
    color: 'var(--accent-agent)',
    backgroundColor: 'rgba(16, 185, 129, 0.05)',
    borderRadius: '12px',
    border: '1px solid var(--accent-agent-glow)'
  },
  emptyState: {
    padding: '3rem',
    textAlign: 'center',
    color: 'var(--text-secondary)',
    backgroundColor: 'var(--bg-card)',
    borderRadius: '12px',
    border: '1px dashed var(--border-light)'
  }
};

export default Dashboard;
