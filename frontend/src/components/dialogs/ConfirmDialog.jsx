import React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { AlertTriangle } from "lucide-react";

const ConfirmDialog = ({ open, onClose, config }) => {
  if (!config) return null;

  const {
    title = "Are you sure?",
    description = "This action cannot be undone.",
    confirmText = "Confirm",
    cancelText = "Cancel",
    destructive = false,
  } = config;

  return (
    <AlertDialog open={open} onOpenChange={() => onClose(false)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-start gap-3">
            <AlertTriangle
              className={`h-5 w-5 mt-1 ${
                destructive ? "text-red-600" : "text-yellow-600"
              }`}
            />
            <div>
              <AlertDialogTitle className="text-[#161E54]">
                {title}
              </AlertDialogTitle>
              <AlertDialogDescription className="mt-2">
                {description}
              </AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => onClose(false)}>
            {cancelText}
          </AlertDialogCancel>

          <AlertDialogAction
            className={
              destructive
                ? "bg-red-600 hover:bg-red-700"
                : "bg-[#161E54] hover:bg-[#1E2670]"
            }
            onClick={() => onClose(true)}
          >
            {confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmDialog;
