// src/components/FormInput.tsx
import React from "react";

type Props = {
  id?: string;
  name?: string;
  type?: string;
  value?: string | number;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  className?: string;
};

export const FormInput: React.FC<Props> = (props) => {
  return (
    <input
      {...props}
      className={
        "w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder-neutral-500 dark:placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white focus:border-transparent transition-all " +
        (props.className || "")
      }
    />
  );
};
