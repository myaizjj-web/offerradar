import React from 'react';
import { Flag, ThumbsUp, AlertTriangle, ChevronRight, Clock, MapPin, DollarSign, Link } from 'lucide-react';

const JobCard = ({ job, onClick }) => {
  const { title, company, location, salary, source, matchScore, humanJd, tags, deadline } = job;
  
  // Color code based on match score
  const getScoreColor = (score) => {
    if (score >= 80) return 'var(--accent-agent)';
    if (score >= 60) return '#eab308'; // yellow
    return 'var(--accent-alert)';
  };

  return (
    <div className="glass-panel" style={styles.card} onClick={onClick}>
      <div style={styles.header}>
        <div>
          <h3 style={styles.title}>{title}</h3>
          <p style={styles.company}>{company}</p>
          <div style={styles.metaRow}>
            <span style={styles.metaItem}><MapPin size={14} /> {location}</span>
            <span style={styles.metaItem}><DollarSign size={14} /> {salary}</span>
            <span style={styles.metaItem}><Link size={14} /> Source: {source}</span>
          </div>
        </div>
        <div style={{ ...styles.scoreBadge, borderColor: getScoreColor(matchScore), color: getScoreColor(matchScore) }}>
          <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>{matchScore}</span>
        </div>
      </div>

      <div style={styles.translation}>
        <span style={styles.translationLabel}>Agent Translation:</span>
        <p style={styles.humanJd}>{humanJd}</p>
      </div>

      <div style={styles.radarSection}>
        <div style={styles.tagsContainer}>
          {tags.green.map((tag, i) => (
            <span key={i} style={{ ...styles.tag, ...styles.greenTag }}>
              <ThumbsUp size={12} /> {tag}
            </span>
          ))}
          {tags.red.map((tag, i) => (
            <span key={i} style={{ ...styles.tag, ...styles.redTag }}>
              <AlertTriangle size={12} /> {tag}
            </span>
          ))}
        </div>
      </div>

      <div style={styles.footer}>
        <div style={styles.deadline}>
          <Clock size={16} />
          <span>Deadline: {deadline}</span>
        </div>
        <button style={styles.detailsBtn}>
          View Deep Scan <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
    cursor: 'pointer',
    transition: 'transform 0.2s',
    ':hover': { transform: 'translateY(-2px)' }
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    margin: '0 0 0.25rem 0',
    fontSize: '1.25rem',
    color: 'var(--text-primary)',
  },
  company: {
    margin: '0 0 0.5rem 0',
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
  },
  metaRow: {
    display: 'flex',
    gap: '1rem',
    marginTop: '0.25rem',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    fontSize: '0.75rem',
    color: 'var(--text-secondary)',
  },
  scoreBadge: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    border: '2px solid',
  },
  translation: {
    backgroundColor: 'var(--bg-dark)',
    padding: '0.75rem',
    borderRadius: '8px',
    borderLeft: '3px solid var(--accent-agent)',
  },
  translationLabel: {
    fontSize: '0.75rem',
    fontWeight: '600',
    color: 'var(--accent-agent)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  humanJd: {
    margin: '0.25rem 0 0 0',
    fontSize: '0.875rem',
    lineHeight: '1.5',
    color: 'var(--text-primary)',
  },
  radarSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  tagsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  tag: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.375rem',
    padding: '0.25rem 0.625rem',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontWeight: '500',
  },
  greenTag: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    color: 'var(--accent-agent)',
    border: '1px solid rgba(16, 185, 129, 0.2)',
  },
  redTag: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    color: 'var(--accent-alert)',
    border: '1px solid rgba(239, 68, 68, 0.2)',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '0.5rem',
    paddingTop: '1rem',
    borderTop: '1px solid var(--border-light)',
  },
  deadline: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
  },
  detailsBtn: {
    color: 'var(--accent-agent)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    fontSize: '0.875rem',
    fontWeight: '500',
  }
};

export default JobCard;
