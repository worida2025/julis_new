import React from 'react';

interface CardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
}

const Card: React.FC<CardProps> = ({ icon, title, description, buttonText }) => {
  return (
    <div className="bg-[#161b22] p-6 rounded-lg flex flex-col items-start">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      <button className="bg-blue-600 text-white py-2 px-4 rounded-lg mt-auto hover:bg-blue-700">
        {buttonText}
      </button>
    </div>
  );
};

export default Card;