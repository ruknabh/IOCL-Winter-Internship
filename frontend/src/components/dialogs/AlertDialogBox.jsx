import React from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { CheckCircle, AlertTriangle, Info } from "lucide-react";

const ICONS = {
  success: <CheckCircle className="w-5 h-5 text-green-600" />,
  error: <AlertTriangle className="w-5 h-5 text-red-600" />,
  info: <Info className="w-5 h-5 text-blue-600" />,
};

const AlertDialogBox = ({ open, config, onClose }) => {
  if (!config) return null;

  const {
    title = "Notice",
    description = "",
    type = "info", // info | success | error
    buttonText = "OK",
  } = config;

  return (
    <AlertDialog open={open} onOpenChange={() => onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-start gap-3">
            {ICONS[type]}
            <div>
              <AlertDialogTitle className="text-[#161E54]">
                {title}
              </AlertDialogTitle>
              {description && (
                <AlertDialogDescription className="mt-1">
                  {description}
                </AlertDialogDescription>
              )}
            </div>
          </div>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogAction
            className="bg-[#161E54] hover:bg-[#1E2670]"
            onClick={onClose}
          >
            {buttonText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AlertDialogBox;
