import React from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  gradient?: string;
}

const Button: React.FC<Props> = ({
  children,
  gradient = "from-orange-400 to-red-500",
  className = "",
  ...props
}) => {
  return (
    <button
      className={`bg-gradient-to-r ${gradient} text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;