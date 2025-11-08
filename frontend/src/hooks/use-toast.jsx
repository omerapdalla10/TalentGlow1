import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback(({ title, description, variant = 'default', duration = 3000 }) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 9999 }}>
        {toasts.map(({ id, title, description, variant }) => (
          <div
            key={id}
            style={{
              marginBottom: 12,
              padding: '16px 24px',
              borderRadius: 8,
              background: variant === 'destructive' ? '#fee2e2' : '#e0f2fe',
              color: variant === 'destructive' ? '#b91c1c' : '#0369a1',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              minWidth: 240,
              maxWidth: 320,
            }}
          >
            <div style={{ fontWeight: 600 }}>{title}</div>
            {description && <div style={{ fontSize: 14, marginTop: 4 }}>{description}</div>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}; 