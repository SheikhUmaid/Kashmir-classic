import { createContext, useContext, useState, useEffect } from 'react';

const WaitlistContext = createContext();

export function WaitlistProvider({ children }) {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('waitlist-submissions');
    if (stored) {
      try {
        setSubmissions(JSON.parse(stored));
      } catch {
        setSubmissions([]);
      }
    }
  }, []);

  const addSubmission = (data) => {
    const newSubmissions = [...submissions, { ...data, id: Date.now(), createdAt: new Date().toISOString() }];
    setSubmissions(newSubmissions);
    localStorage.setItem('waitlist-submissions', JSON.stringify(newSubmissions));
  };

  return (
    <WaitlistContext.Provider value={{ submissions, addSubmission }}>
      {children}
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  const context = useContext(WaitlistContext);
  if (!context) {
    throw new Error('useWaitlist must be used within a WaitlistProvider');
  }
  return context;
}
