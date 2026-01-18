import React, { createContext, useContext, useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import PromptDialog from "./PromptDialog";
import AlertDialogBox from "./AlertDialogBox";

const DialogContext = createContext(null);

export const DialogProvider = ({ children }) => {
  const [confirmState, setConfirmState] = useState({
    open: false,
    config: null,
    resolver: null,
  });

  const [promptState, setPromptState] = useState({
    open: false,
    config: null,
    resolver: null,
  });

  const [alertState, setAlertState] = useState({
    open: false,
    config: null,
    resolver: null,
  });

  /* 🔹 ALERT */
  const alert = (config) =>
    new Promise((resolve) => {
      setAlertState({
        open: true,
        config,
        resolver: resolve,
      });
    });

  const closeAlert = () => {
    alertState.resolver?.();
    setAlertState({ open: false, config: null, resolver: null });
  };

  /* 🔹 CONFIRM */
  const confirm = (config) =>
    new Promise((resolve) => {
      setConfirmState({
        open: true,
        config,
        resolver: resolve,
      });
    });

  const closeConfirm = (result) => {
    confirmState.resolver?.(result);
    setConfirmState({ open: false, config: null, resolver: null });
  };

  /* 🔹 PROMPT */
  const prompt = (config) =>
    new Promise((resolve) => {
      setPromptState({
        open: true,
        config,
        resolver: resolve,
      });
    });

  const closePrompt = (value) => {
    promptState.resolver?.(value);
    setPromptState({ open: false, config: null, resolver: null });
  };

  return (
    <DialogContext.Provider value={{ alert, confirm, prompt }}>
      {children}

      <AlertDialogBox
        open={alertState.open}
        config={alertState.config}
        onClose={closeAlert}
      />

      <ConfirmDialog
        open={confirmState.open}
        config={confirmState.config}
        onClose={closeConfirm}
      />

      <PromptDialog
        open={promptState.open}
        config={promptState.config}
        onClose={closePrompt}
      />
    </DialogContext.Provider>
  );
};

export const useDialog = () => {
  const ctx = useContext(DialogContext);
  if (!ctx) {
    throw new Error("useDialog must be used inside DialogProvider");
  }
  return ctx;
};
