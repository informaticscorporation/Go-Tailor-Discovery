import React from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface NeuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "icon";
  isPressed?: boolean;
}

export const NeuButton = React.forwardRef<HTMLButtonElement, NeuButtonProps>(
  ({ className, variant = "default", isPressed, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative flex items-center justify-center rounded-2xl font-semibold outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
          variant === "default" && "neu-btn text-slate-700 px-6 py-3",
          variant === "primary" && "neu-btn-primary px-8 py-4 text-lg",
          variant === "icon" && "neu-btn p-3 rounded-full text-slate-600",
          isPressed && "neu-pressed transform translate-y-px",
          props.disabled && "opacity-50 cursor-not-allowed transform-none shadow-neu",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
NeuButton.displayName = "NeuButton";

interface NeuInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

export const NeuInput = React.forwardRef<HTMLInputElement, NeuInputProps>(
  ({ className, icon, ...props }, ref) => {
    return (
      <div className="relative flex items-center">
        {icon && <div className="absolute left-4 text-slate-400 z-10">{icon}</div>}
        <input
          ref={ref}
          className={cn(
            "w-full neu-pressed rounded-2xl px-6 py-4 text-slate-700 placeholder:text-slate-400",
            "outline-none focus:ring-2 focus:ring-primary/30 transition-all",
            icon && "pl-12",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
NeuInput.displayName = "NeuInput";

interface NeuTextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const NeuTextArea = React.forwardRef<HTMLTextAreaElement, NeuTextAreaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full neu-pressed rounded-2xl px-6 py-4 text-slate-700 placeholder:text-slate-400",
          "outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none min-h-[120px]",
          className
        )}
        {...props}
      />
    );
  }
);
NeuTextArea.displayName = "NeuTextArea";

interface NeuCardProps extends HTMLMotionProps<"div"> {
  inset?: boolean;
}

export const NeuCard = React.forwardRef<HTMLDivElement, NeuCardProps>(
  ({ className, inset, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "rounded-3xl p-6 md:p-8",
          inset ? "neu-pressed" : "neu-flat",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
NeuCard.displayName = "NeuCard";
