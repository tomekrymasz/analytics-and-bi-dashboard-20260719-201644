import React from 'react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'destructive' }> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyle = "px-4 py-2 rounded-md font-medium text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary: "bg-slate-800 text-slate-100 hover:bg-slate-700 focus:ring-slate-600",
    outline: "border border-slate-700 text-slate-300 hover:bg-slate-800 focus:ring-slate-600",
    destructive: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className = '', ...props }) => {
  return (
    <div className={`bg-slate-900 border border-slate-800 rounded-lg shadow-sm p-5 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ className = '', ...props }) => {
  return (
    <input 
      className={`w-full bg-slate-950 border border-slate-800 text-slate-100 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`} 
      {...props} 
    />
  );
};

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({ children, className = '', ...props }) => {
  return (
    <select 
      className={`w-full bg-slate-950 border border-slate-800 text-slate-100 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${className}`} 
      {...props}
    >
      {children}
    </select>
  );
};

export const Table: React.FC<React.HTMLAttributes<HTMLTableElement>> = ({ children, className = '', ...props }) => (
  <table className={`w-full text-left border-collapse text-sm text-slate-300 ${className}`} {...props}>{children}</table>
);

export const Thead: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ children }) => (
  <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 font-semibold">{children}</thead>
);

export const Tbody: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ children }) => (
  <tbody className="divide-y divide-slate-800">{children}</tbody>
);

export const Tr: React.FC<React.HTMLAttributes<HTMLTableRowElement>> = ({ children, className = '' }) => (
  <tr className={`hover:bg-slate-850 transition-colors ${className}`}>{children}</tr>
);

export const Th: React.FC<React.HTMLAttributes<HTMLTableCellElement>> = ({ children, className = '' }) => (
  <th className={`p-3 font-medium ${className}`}>{children}</th>
);

export const Td: React.FC<React.HTMLAttributes<HTMLTableCellElement>> = ({ children, className = '' }) => (
  <td className={`p-3 ${className}`}>{children}</td>
);
