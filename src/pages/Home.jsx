import React from "react";
import Header from "../components/Header";
import JobQuestCard from "../components/JobQuestCard";
import FeedbackLoop from "../components/FeedbackLoop";
import ResumeUploader from "../components/ResumeUploader";

const Home = ({ toggleDark }) => {
  return (
    <div>
      <Header toggleDark={toggleDark} />
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <JobQuestCard title="Apply to 3 Companies" status="Pending" />
        <JobQuestCard title="Update LinkedIn Profile" status="In Progress" />
        <JobQuestCard title="Resume Feedback Submitted" status="Completed" />
        <FeedbackLoop />
        <ResumeUploader />
      </div>
    </div>
  );
};

export default Home;
