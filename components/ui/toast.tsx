'use client';

import { useEffect } from 'react';
import { XCircle, CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  type?: ToastType;
  title: string;
  message?: string;
  duration?: number;
  onClose: () => void;
}

const iconMap = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertCircle,
  info: Info,
};

const colorMap = {
  success: 'bg-green-50 text-green-800 border-green-200',
  error: 'bg-red-50 text-red-800 border-red-200',
  warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
  info: 'bg-blue-50 text-blue-800 border-blue-200',
};

const iconColorMap = {
  success: 'text-green-500',
  error: 'text-red-500',
  warning: 'text-yellow-500',
  info: 'text-blue-500',
};

const borderColorMap = {
  success: 'border-green-200',
  error: 'border-red-200',
  warning: 'border-yellow-200',
  info: 'border-blue-200',
};

const hoverColorMap = {
  success: 'hover:bg-green-100',
  error: 'hover:bg-red-100',
  warning: 'hover:bg-yellow-100',
  info: 'hover:bg-blue-100',
};

export function Toast({
  type = 'info',
  title,
  message,
  duration = 5000,
  onClose
}: ToastProps) {
  const Icon = iconMap[type];

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  return (
    <div
      className={`toast-enter max-w-md w-full shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black ring-opacity-5 ${colorMap[type]}`}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <div className="flex-1 w-0 p-4">
        <div className="flex items-start">
          <div className="flex-shrink-0 pt-0.5">
            <Icon className={`h-5 w-5 ${iconColorMap[type]}`} aria-hidden="true" />
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-semibold">
              {title}
            </p>
            {message && (
              <p className="mt-1 text-sm opacity-90">
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
      <div className={`flex ${borderColorMap[type]}`}>
        <button
          onClick={onClose}
          className={`w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors ${hoverColorMap[type]}`}
          aria-label="닫기"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// Toast Container Component
interface ToastContainerProps {
  toasts: Array<{
    id: string;
    type?: ToastType;
    title: string;
    message?: string;
  }>;
  removeToast: (id: string) => void;
}

export function ToastContainer({ toasts, removeToast }: ToastContainerProps) {
  return (
    <>
      {/* 모바일 뷰 - 하단 중앙 */}
      <div className="fixed z-50 bottom-4 left-4 right-4 space-y-4 sm:hidden pointer-events-none">
        <div className="flex flex-col items-center space-y-4">
          {toasts.map((toast) => (
            <div key={toast.id} className="toast-wrapper w-full max-w-sm pointer-events-auto">
              <Toast
                type={toast.type}
                title={toast.title}
                message={toast.message}
                onClose={() => removeToast(toast.id)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 데스크톱 뷰 - 상단 우측 */}
      <div className="hidden sm:block fixed z-50 top-4 right-4 space-y-4 pointer-events-none">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast-wrapper pointer-events-auto">
            <Toast
              type={toast.type}
              title={toast.title}
              message={toast.message}
              onClose={() => removeToast(toast.id)}
            />
          </div>
        ))}
      </div>
    </>
  );
}

// Custom hook for managing toasts
import { useState, useCallback } from 'react';

export function useToast() {
  const [toasts, setToasts] = useState<Array<{
    id: string;
    type?: ToastType;
    title: string;
    message?: string;
  }>>([]);

  const addToast = useCallback((toast: {
    type?: ToastType;
    title: string;
    message?: string;
  }) => {
    const id = Math.random().toString(36).substring(7);
    setToasts((prev) => [...prev, { ...toast, id }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    const toastElement = document.querySelector(`[data-toast-id="${id}"]`);
    if (toastElement) {
      toastElement.classList.add('toast-exit');
      setTimeout(() => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
      }, 300);
    } else {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }
  }, []);

  return {
    toasts,
    addToast,
    removeToast,
  };
}