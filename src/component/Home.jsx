import React from "react";
import HomeTopBar from "./HomeTopBar";
import StoriesRow from "./StoriesRow";
import Feed from "./Feed";

const Home = () => {
  return (
    <>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <HomeTopBar />
        <StoriesRow />
        <Feed />

        {/* Placeholder body (feed comes next) */}
        <div className="flex items-center justify-center h-[calc(100vh-3.5rem)] text-gray-400 dark:text-gray-500 transition-colors duration-300">
          Feed coming next…
        </div>
      </div>
    </>
  );
};

export default Home;
