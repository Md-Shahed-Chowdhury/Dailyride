import React from 'react';
import clsx from 'clsx';

export const Card = ({ children, className, noPadding, ...props }) => {
  return (
    <div
      className={clsx(
        'bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden',
        !noPadding && 'p-5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
