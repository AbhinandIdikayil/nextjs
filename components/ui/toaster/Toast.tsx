"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  addToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Function to create a new toast item
  const addToast = (message: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  // Function to remove a toast item
  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}

      {/* Floating container fixed to the bottom-right of the screen */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-full max-w-sm pointer-events-none p-4">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto w-full">
            <ToastItemCard toast={toast} onDismiss={removeToast} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// Hook to use the toast trigger in pages/components
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

const icons = {
  success: <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />,
  error: <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />,
  warning: <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />,
  info: <Info className="w-5 h-5 text-blue-600 shrink-0" />,
};

const bgColors = {
  success: "bg-emerald-50 border-emerald-200 text-emerald-950",
  error: "bg-rose-50 border-rose-200 text-rose-950",
  warning: "bg-amber-50 border-amber-200 text-amber-955",
  info: "bg-blue-50 border-blue-200 text-blue-955",
};

// Toast Card visual component
function ToastItemCard({ toast, onDismiss }: { toast: ToastItem; onDismiss: (id: string) => void }) {
  const { id, message, type } = toast;

  // Auto dismiss after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(id);
    }, 3000);
    return () => clearTimeout(timer);
  }, [id, onDismiss]);

  return (
    <div
      className={`p-4 border rounded-2xl shadow-lg flex gap-3 items-center justify-between transition-all ${bgColors[type]}`}
    >
      <div className="flex gap-2.5 items-center min-w-0">
        {icons[type]}
        <p className="text-sm font-semibold truncate leading-tight">{message}</p>
      </div>

      <button
        onClick={() => onDismiss(id)}
        className="shrink-0 text-zinc-400 hover:text-zinc-650 cursor-pointer p-0.5"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
