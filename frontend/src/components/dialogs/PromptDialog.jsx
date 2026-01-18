import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare } from "lucide-react";

const PromptDialog = ({ open, config, onClose }) => {
  const [value, setValue] = useState("");

  useEffect(() => {
    if (!open) setValue("");
  }, [open]);

  if (!config) return null;

  const {
    title = "Enter value",
    description,
    placeholder = "Type here...",
    confirmText = "Submit",
    cancelText = "Cancel",
  } = config;

  const handleConfirm = () => {
    if (!value.trim()) return;
    onClose(value.trim());
  };

  return (
    <Dialog open={open} onOpenChange={() => onClose(null)}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <MessageSquare className="w-5 h-5 mt-1 text-[#F16D34]" />
            <div>
              <DialogTitle className="text-[#161E54]">
                {title}
              </DialogTitle>
              {description && (
                <DialogDescription className="mt-1">
                  {description}
                </DialogDescription>
              )}
            </div>
          </div>
        </DialogHeader>

        <Textarea
          autoFocus
          rows={3}
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />

        <DialogFooter>
          <Button variant="outline" onClick={() => onClose(null)}>
            {cancelText}
          </Button>
          <Button
            className="bg-[#161E54] hover:bg-[#1E2670]"
            onClick={handleConfirm}
          >
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PromptDialog;
