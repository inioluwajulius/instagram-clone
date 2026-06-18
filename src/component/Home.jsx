import React from "react";
import HomeTopBar from "./HomeTopBar";
import StoriesRow from "./StoriesRow";
import Feed from "./Feed";
import Suggestions from "./Suggestions";
import BottomNav from "./BottomNav";
import Sidebar from "./Sidebar";

const Home = () => {
  return (
    <div className="flex min-h-screen bg-background text-white overflow-hidden font-sans relative">
      {/* Background glow effects */}
      <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="fixed bottom-[-20%] left-[20%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }} />

      <Sidebar />

      <main className="flex-1 flex flex-col relative h-screen overflow-y-auto custom-scrollbar md:px-10 pb-24 md:pb-0">
        <HomeTopBar />
        
        <div className="flex-1 max-w-[850px] mx-auto w-full flex gap-10 pt-6">
          {/* Main Feed Column */}
          <div className="flex-1 w-full max-w-[630px]">
            <StoriesRow />
            <div className="mt-8">
              <Feed />
            </div>
          </div>

          {/* Right Sidebar Suggestions */}
          <div className="hidden lg:block w-[320px]">
            <Suggestions />
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Home;
