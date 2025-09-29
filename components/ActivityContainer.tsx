
import React from 'react';

interface ActivityContainerProps {
  title: string;
  children: React.ReactNode;
}

const ActivityContainer: React.FC<ActivityContainerProps> = ({ title, children }) => {
  return (
    <div className="bg-white/70 backdrop-blur-sm p-4 md:p-8 rounded-3xl shadow-lg w-full max-w-4xl mx-auto animate-scale-in-center">
      <h2 className="text-3xl md:text-4xl font-black text-center text-blue-800 mb-6 drop-shadow-sm">{title}</h2>
      <div>{children}</div>
    </div>
  );
};

export default ActivityContainer;