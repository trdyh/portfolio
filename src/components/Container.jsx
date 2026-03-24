import React from 'react';

const Container = ({ children, className = "" }) => {
  return (
    <div className={`max-w-[1400px] mx-auto w-full px-6 md:px-10 lg:px-12 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
