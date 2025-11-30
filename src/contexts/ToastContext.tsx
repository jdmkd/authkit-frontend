// src/contexts/ToastContext.tsx
"use client";
import React, { createContext, useContext, useState } from "react";

type Toast = { id: string; type?: "success" | "error" | "info"; title?: string; message: string };
type ToastContextType = { addToast: (t: Omit<Toast, "id">) => void };

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const addToast = (t: Omit<Toast, "id">) => {
    const toast = { id: String(Date.now()) + Math.random(), ...t };
    setToasts((s) => [toast, ...s]);
    setTimeout(() => {
      setToasts((s) => s.filter((x) => x.id !== toast.id));
    }, 5000);
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2 z-50">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-2 rounded-md shadow text-sm ${
              t.type === "success" ? "bg-green-600 text-white" : t.type === "error" ? "bg-red-600 text-white" : "bg-gray-800 text-white"
            }`}
          >
            <div className="font-medium">{t.title}</div>
            <div>{t.message}</div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
};
