import React, { useState } from 'react';
import { UploadCloud, CheckCircle2 } from 'lucide-react';

const CVUploader = ({ onPreferencesSaved, defaultPrefs = '' }) => {
  const [isDragged, setIsDragged] = useState(false);
  const [prefs, setPrefs] = useState(defaultPrefs);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onPreferencesSaved) {
        onPreferencesSaved(prefs);
      }
    }, 1000); // simulate upload & analysis
  };
  
  return (
    <div className="glass-panel" style={styles.container}>
      <h2 style={styles.heading}>Initial Intel Gathering</h2>
      <p style={styles.subhead}>Upload your latest CV or enter your preferences to calibrate the Radar.</p>
      
      <div 
        style={{
          ...styles.dropzone,
          borderColor: isDragged ? 'var(--accent-agent)' : 'var(--border-light)',
          backgroundColor: isDragged ? 'var(--accent-agent-glow)' : 'var(--bg-card)'
        }}
        onDragOver={(e) => { e.preventDefault(); setIsDragged(true); }}
        onDragLeave={() => setIsDragged(false)}
        onDrop={(e) => { e.preventDefault(); setIsDragged(false); }}
      >
        <UploadCloud size={48} color={isDragged ? 'var(--accent-agent)' : 'var(--text-secondary)'} />
        <p style={styles.dropText}>
          <span style={styles.highlight}>Click to upload</span> or drag and drop<br/>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>PDF, DOCX up to 10MB</span>
        </p>
      </div>

      <div style={styles.preferencesSection}>
        <label style={styles.label}>Operation Parameters (Preferences)</label>
        <textarea 
          style={styles.textarea} 
          placeholder="E.g., 'Looking for a frontend internship in Beijing, must have weekends off, prefer companies with good mentorship and high conversion rate...'"
          value={prefs}
          onChange={(e) => setPrefs(e.target.value)}
        />
      </div>

      <button style={styles.submitBtn} onClick={handleSubmit} disabled={loading}>
        <CheckCircle2 size={18} />
        {loading ? 'Uploading & Analyzing...' : 'Initialize Scan'}
      </button>
    </div>
  );
};

const styles = {
  container: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  heading: {
    margin: 0,
    fontSize: '1.25rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  subhead: {
    margin: 0,
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
  },
  dropzone: {
    border: '2px dashed var(--border-light)',
    borderRadius: '8px',
    padding: '2.5rem 1rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  dropText: {
    margin: 0,
    color: 'var(--text-primary)',
    lineHeight: '1.5',
  },
  highlight: {
    color: 'var(--accent-agent)',
    fontWeight: '500',
  },
  preferencesSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: '500',
    color: 'var(--text-secondary)',
  },
  textarea: {
    width: '100%',
    minHeight: '100px',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-light)',
    borderRadius: '8px',
    padding: '0.75rem',
    color: 'var(--text-primary)',
    fontFamily: 'inherit',
    resize: 'vertical',
    outline: 'none',
  },
  submitBtn: {
    backgroundColor: 'var(--accent-agent)',
    color: '#000',
    padding: '0.75rem 1.5rem',
    borderRadius: '8px',
    fontSize: '0.875rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    transition: 'opacity 0.2s',
  }
};

export default CVUploader;
