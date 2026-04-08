import React, { useState, useEffect } from 'react';

const Alert = ({ type = 'info', message, onClose, duration = 4000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  if (!isVisible) return null;

  const styles = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      title: 'text-green-900 font-semibold',
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-700',
      title: 'text-red-900 font-semibold',
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-700',
      title: 'text-yellow-900 font-semibold',
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      text: 'text-blue-700',
      title: 'text-blue-900 font-semibold',
    },
  };

  const style = styles[type] || styles.info;

  return (
    <div
      className={`fixed top-4 right-4 max-w-md rounded-lg border ${style.bg} ${style.border} p-4 shadow-lg animate-in fade-in slide-in-from-top-2 duration-300 z-50`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className={style.title}>
            {type === 'success' && 'Thành công'}
            {type === 'error' && 'Lỗi'}
            {type === 'warning' && 'Cảnh báo'}
            {type === 'info' && 'Thông tin'}
          </div>
          <p className={`${style.text} text-sm mt-1 leading-relaxed whitespace-pre-wrap`}>
            {message}
          </p>
        </div>
        <button
          onClick={() => {
            setIsVisible(false);
            onClose?.();
          }}
          className={`flex-shrink-0 p-1 rounded hover:bg-white/50 transition-colors mt-0.5`}
          aria-label="Close"
        >
          <span className={`text-xl leading-none ${style.text}`}>×</span>
        </button>
      </div>
    </div>
  );
};

export default Alert;
