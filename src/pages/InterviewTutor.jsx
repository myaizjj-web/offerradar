import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Send, User, Bot } from 'lucide-react';

const InterviewTutor = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const job = location.state?.job;

  const [messages, setMessages] = useState([
    {
      role: 'agent',
      content: `Agent initialized for operation: ${job?.title || 'Unknown'}. Based on your intel gap, here is your first predicted interrogation question:\n\n**${job?.analysis?.predicted_questions[0]?.question || 'Tell me about yourself?'}**`
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsgs = [...messages, { role: 'user', content: input }];
    setMessages(newMsgs);
    setInput('');
    setIsTyping(true);

    // Simulate AI feedback based on STAR method
    setTimeout(() => {
      setIsTyping(false);
      const starAdvice = job?.analysis?.predicted_questions[0]?.star_advice || 'Focus on the Situation, Task, Action, and Result.';
      
      let feedback = '';
      if (input.length < 20) {
        feedback = `[ANALYSIS FAILED] Your response lacks detail. Use the STAR method to structure your answer. \n\nAgent Suggestion: ${starAdvice}`;
      } else {
        feedback = `[ANALYSIS PASSED] Good start. You provided context. To optimize, ensure you highlight the specific *actions* you took and quantify the *results*.\n\nAgent Suggestion: ${starAdvice}`;
      }
      
      setMessages([...newMsgs, { role: 'agent', content: feedback }]);
    }, 1500);
  };

  if (!job) {
    return (
      <div className="app-container" style={{ padding: '2rem' }}>
        <h2>Error: Operation Data Lost</h2>
        <button onClick={() => navigate('/')} style={styles.backBtn}><ArrowLeft size={16} /> Return to Dashboard</button>
      </div>
    );
  }

  return (
    <div className="app-container" style={{ flexDirection: 'column' }}>
      <header style={styles.header}>
        <button onClick={() => navigate('/')} style={styles.backBtn}>
          <ArrowLeft size={16} /> Return to Dashboard
        </button>
        <div style={{ textAlign: 'center', flex: 1 }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem' }}>AI Interview Tutor</h2>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Target: {job.title} @ {job.company}
          </p>
        </div>
        <div style={{ width: '100px' }} /> {/* Spacer */}
      </header>

      <main style={styles.chatContainer}>
        <div className="glass-panel" style={styles.chatWindow}>
          <div style={styles.messageList}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ ...styles.messageWrapper, justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                {msg.role === 'agent' && <div style={styles.avatarAgent}><Bot size={16} /></div>}
                <div style={{
                  ...styles.bubble,
                  backgroundColor: msg.role === 'user' ? 'var(--bg-panel)' : 'rgba(16, 185, 129, 0.1)',
                  border: msg.role === 'user' ? '1px solid var(--border-light)' : '1px solid var(--accent-agent-glow)',
                  color: msg.role === 'user' ? 'var(--text-primary)' : 'var(--accent-agent)'
                }}>
                  {msg.content}
                </div>
                {msg.role === 'user' && <div style={styles.avatarUser}><User size={16} /></div>}
              </div>
            ))}
            {isTyping && (
              <div style={{ ...styles.messageWrapper, justifyContent: 'flex-start' }}>
                <div style={styles.avatarAgent}><Bot size={16} /></div>
                <div style={{ ...styles.bubble, backgroundColor: 'transparent', color: 'var(--text-secondary)' }}>
                  Analyzing response metrics...
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} style={styles.inputArea}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Draft your response here (Use STAR method)..." 
              style={styles.input}
            />
            <button type="submit" style={styles.sendBtn} disabled={!input.trim()}>
              <Send size={18} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    alignItems: 'center',
    padding: '1rem 2rem',
    borderBottom: '1px solid var(--border-light)',
    backgroundColor: 'var(--bg-dark)',
  },
  backBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--text-secondary)',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'color 0.2s',
  },
  chatContainer: {
    flex: 1,
    padding: '2rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: 'calc(100vh - 73px)', // minus header height
  },
  chatWindow: {
    width: '100%',
    maxWidth: '800px',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  messageList: {
    flex: 1,
    padding: '1.5rem',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  messageWrapper: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '0.75rem',
  },
  avatarAgent: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent-agent)',
    color: '#000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarUser: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border-light)',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubble: {
    maxWidth: '70%',
    padding: '1rem',
    borderRadius: '12px',
    fontSize: '0.875rem',
    lineHeight: '1.6',
    whiteSpace: 'pre-wrap',
  },
  inputArea: {
    display: 'flex',
    padding: '1rem',
    borderTop: '1px solid var(--border-light)',
    backgroundColor: 'var(--bg-dark)',
    gap: '1rem',
  },
  input: {
    flex: 1,
    backgroundColor: 'var(--bg-panel)',
    border: '1px solid var(--border-light)',
    borderRadius: '8px',
    padding: '0.75rem 1rem',
    color: 'var(--text-primary)',
    fontSize: '0.875rem',
    outline: 'none',
  },
  sendBtn: {
    backgroundColor: 'var(--accent-agent)',
    color: '#000',
    width: '48px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.2s',
  }
};

export default InterviewTutor;
