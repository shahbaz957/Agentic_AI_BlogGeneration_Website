import React, { useId } from "react";

const Input = React.forwardRef(function Input(
  { label, type = "text", className = "", ...props },
  ref
) {
  const id = useId();
  return (
    <div className="w-full">
      {label && (
        <label
          className="block mb-1 pl-1 text-sm font-medium text-gray-700 dark:text-gray-300"
          htmlFor={id}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        id={id}
        ref={ref}
        className={`
          w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 
          bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 
          placeholder-gray-400 dark:placeholder-gray-500 
          shadow-sm transition-all duration-300 ease-in-out 
          focus:border-blue-500 focus:ring-2 focus:ring-blue-400 focus:ring-offset-0 
          focus:shadow-md hover:shadow 
          outline-none
          ${className}
        `}
        {...props}
      />
    </div>
  );
});

export default Input;
