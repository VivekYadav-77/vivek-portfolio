"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type NotificationType = "success" | "error" | "info" | "confirm";

interface NotificationOptions {
  type?: NotificationType;
  onConfirm?: () => void;
  onCancel?: () => void;
}

interface AdminNotificationContextProps {
  showAlert: (message: string, type?: "success" | "error" | "info") => void;
  showConfirm: (message: string, onConfirm: () => void, onCancel?: () => void) => void;
}

const AdminNotificationContext = createContext<AdminNotificationContextProps | undefined>(undefined);

export function useAdminNotification() {
  const context = useContext(AdminNotificationContext);
  if (!context) {
    throw new Error("useAdminNotification must be used within an AdminNotificationProvider");
  }
  return context;
}

export function AdminNotificationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [type, setType] = useState<NotificationType>("info");
  const [message, setMessage] = useState("");
  const [onConfirmCallback, setOnConfirmCallback] = useState<(() => void) | undefined>(undefined);
  const [onCancelCallback, setOnCancelCallback] = useState<(() => void) | undefined>(undefined);

  const showAlert = (msg: string, t: "success" | "error" | "info" = "info") => {
    setMessage(msg);
    setType(t);
    setOnConfirmCallback(undefined);
    setOnCancelCallback(undefined);
    setIsOpen(true);
  };

  const showConfirm = (msg: string, onConfirm: () => void, onCancel?: () => void) => {
    setMessage(msg);
    setType("confirm");
    setOnConfirmCallback(() => onConfirm);
    setOnCancelCallback(() => onCancel);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleConfirm = () => {
    setIsOpen(false);
    if (onConfirmCallback) onConfirmCallback();
  };

  const handleCancel = () => {
    setIsOpen(false);
    if (onCancelCallback) onCancelCallback();
  };

  // Determine styles based on type
  const headerBgColor = 
    type === "error" 
      ? "bg-[var(--color-admin-pink)]" 
      : type === "success" 
      ? "bg-[var(--color-admin-mint)]" 
      : "bg-[var(--color-admin-yellow)]";
      
  const headerText = 
    type === "error" 
      ? "ERROR DETECTED" 
      : type === "success" 
      ? "EXECUTION SUCCESS" 
      : type === "confirm"
      ? "CONFIRM ACTION"
      : "SYSTEM NOTICE";

  const iconName = 
    type === "error" 
      ? "gavel" 
      : type === "success" 
      ? "check_circle" 
      : type === "confirm"
      ? "help"
      : "info";

  return (
    <AdminNotificationContext.Provider value={{ showAlert, showConfirm }}>
      {children}

      {/* Neo-Brutalist Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-4 backdrop-blur-[2px] transition-all duration-200">
          <div 
            className="bg-white dark:bg-[#1A1A1A] border-4 border-black p-6 md:p-8 max-w-md w-full relative animate-[pop-in_0.35s_cubic-bezier(0.175,0.885,0.32,1.275)_forwards] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            role="alertdialog"
            aria-modal="true"
          >
            {/* Rotate Sticker Tag */}
            <div className={`absolute -top-4 -left-4 ${headerBgColor} text-black border-2 border-black px-4 py-1 font-bold text-xs uppercase tracking-wider -rotate-3 z-10 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
              {headerText}
            </div>

            <div className="flex items-center gap-3 border-b-2 border-black dark:border-white/20 pb-4 mb-5 mt-2">
              <span className={`material-symbols-outlined text-3xl ${type === 'error' ? 'text-[var(--color-admin-pink)]' : type === 'success' ? 'text-[var(--color-admin-mint)]' : 'text-[var(--color-admin-yellow)]'}`}>
                {iconName}
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-black/50 dark:text-white/50">
                System Diagnostics
              </span>
            </div>

            {/* Message Body */}
            <div className="mb-6 font-mono text-sm leading-relaxed text-black dark:text-white break-words max-h-[300px] overflow-y-auto pr-2">
              {message}
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              {type === "confirm" ? (
                <>
                  <button 
                    onClick={handleConfirm}
                    className="flex-1 admin-btn admin-btn-mint btn-hard-push font-bold uppercase py-2 text-center text-sm border-2 border-black"
                  >
                    CONFIRM
                  </button>
                  <button 
                    onClick={handleCancel}
                    className="flex-1 admin-btn admin-btn-pink btn-hard-push font-bold uppercase py-2 text-center text-sm border-2 border-black"
                  >
                    CANCEL
                  </button>
                </>
              ) : (
                <button 
                  onClick={handleClose}
                  className={`w-full admin-btn ${
                    type === "error" 
                      ? "admin-btn-pink" 
                      : type === "success" 
                      ? "admin-btn-mint" 
                      : "admin-btn-yellow"
                  } btn-hard-push font-bold uppercase py-2.5 text-center text-sm border-2 border-black`}
                >
                  DISMISS NODE
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminNotificationContext.Provider>
  );
}
