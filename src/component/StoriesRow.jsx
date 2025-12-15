import React from "react";

const StoriesRow = () => {
    const stories = Array.from({ length: 10 }).map((_, i) => ({
  id: i + 1,
  username: `user${i + 1}`,
}));
  return (
    <>
      <div className="border-b bg-white">
        <div className="flex gap-4 px-4 py-3 overflow-x-auto max-w-md mx-auto scrollbar-hide">
          {stories.map((story) => (
            <div
              key={story.id}
              className="flex flex-col items-center gap-1 shrink-0"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-400 p-[2px]">
                <div className="w-full h-full rounded-full bg-gray-200" />
              </div>
              <span className="text-xs text-gray-700 max-w-[4rem] truncate">
                {story.username}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default StoriesRow;
