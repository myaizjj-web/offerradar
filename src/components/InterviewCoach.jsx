import React from 'react';
import { Target, MessageSquare, AlertCircle } from 'lucide-react';

const InterviewCoach = ({ analysis }) => {
  if (!analysis) return null;

  return (
    <div className="glass-panel" style={styles.container}>
      <div style={styles.header}>
        <Target color="var(--accent-agent)" size={24} />
        <h3 style={styles.title}>AI Coach: Deep Scan Analysis</h3>
      </div>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>
          <AlertCircle size={16} /> Gap Analysis
        </h4>
        <p style={styles.gapText}>{analysis.gap_analysis}</p>
      </div>

      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>
          <MessageSquare size={16} /> Predicted Interrogation
        </h4>
        <div style={styles.questionsList}>
          {analysis.predicted_questions.map((q, idx) => (
            <div key={idx} style={styles.questionCard}>
              <div style={styles.qBubble}>
                <span style={styles.qLabel}>Q{idx + 1}</span>
                <p style={styles.qText}>{q.question}</p>
              </div>
              <div style={styles.aBubble}>
                <span style={styles.aLabel}>STAR Strategy:</span>
                <p style={styles.aText}>{q.star_advice}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    marginTop: '1.5rem',
    borderTop: '2px solid var(--accent-agent)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  title: {
    margin: 0,
    fontSize: '1.25rem',
    color: 'var(--text-primary)',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  sectionTitle: {
    margin: 0,
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  gapText: {
    margin: 0,
    fontSize: '0.875rem',
    lineHeight: '1.6',
    padding: '1rem',
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
    borderLeft: '3px solid var(--accent-alert)',
    borderRadius: '4px',
    color: 'var(--text-primary)',
  },
  questionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  questionCard: {
    backgroundColor: 'var(--bg-dark)',
    borderRadius: '8px',
    padding: '1rem',
    border: '1px solid var(--border-light)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  qBubble: {
    display: 'flex',
    gap: '0.75rem',
  },
  qLabel: {
    fontWeight: '700',
    color: 'var(--accent-alert)',
    fontSize: '1rem',
  },
  qText: {
    margin: 0,
    fontSize: '1rem',
    fontWeight: '500',
    lineHeight: '1.4',
  },
  aBubble: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    paddingTop: '0.75rem',
    borderTop: '1px dashed var(--border-light)',
  },
  aLabel: {
    fontSize: '0.75rem',
    fontWeight: '600',
    color: 'var(--accent-agent)',
  },
  aText: {
    margin: 0,
    fontSize: '0.875rem',
    lineHeight: '1.5',
    color: 'var(--text-secondary)',
  }
};

export default InterviewCoach;
