import React from "react";

const statusColor = {
  "Pending": "text-yellow-500",
  "In Progress": "text-blue-500",
  "Completed": "text-green-600",
};

const JobQuestCard = ({ title, status }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition-all">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className={`text-sm font-medium ${statusColor[status]}`}>Status: {status}</p>
    </div>
  );
};

export default JobQuestCard;
