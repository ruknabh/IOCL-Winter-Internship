import React,{ createContext, useContext, useState } from "react";
import ConfirmDialog from "@/components/dialogs/ConfirmDialog";

const DialogContext = createContext(null);

export const DialogProvider = ({ children }) => {
  const [confirmState, setConfirmState] = useState({
    open: false,
    config: null,
    resolver: null,
  });

  /* 🔹 CONFIRM API */
  const confirm = (config) =>
    new Promise((resolve) => {
      setConfirmState({
        open: true,
        config,
        resolver: resolve,
      });
    });

  /* 🔹 CLOSE HANDLER */
  const handleClose = (result) => {
    confirmState.resolver?.(result);

    setConfirmState({
      open: false,
      config: null,
      resolver: null,
    });
  };

  return (
    <DialogContext.Provider value={{ confirm }}>
      {children}

      {/* 🔷 GLOBAL CONFIRM DIALOG */}
      <ConfirmDialog
        open={confirmState.open}
        config={confirmState.config}
        onClose={handleClose}
      />
    </DialogContext.Provider>
  );
};

/* 🔹 HOOK */
export const useDialog = () => {
  const ctx = useContext(DialogContext);
  if (!ctx) {
    throw new Error(
      "useDialog must be used inside DialogProvider"
    );
  }
  return ctx;
};
