import React from "react";

const StoriesRow = () => {
  // const stories = Array.from({ length: 10 }).map((_, i) => ({
  //   id: i + 1,
  //   username: `user${i + 1}`,
  // }));
  const stories = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    username: `user${i + 1}`,
    avatar: `https://placekitten.com/50/50?image=${i + 1}`,
  }));
  return (
    <>
      {/* <div className="border-b bg-white">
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
      </div> */}
      <div className="flex gap-3 overflow-x-auto p-4 border-b border-gray-200 dark:border-gray-700">
        {stories.map((story) => (
          <div
            key={story.id}
            className="flex flex-col items-center min-w-[60px]"
          >
            <img
              className="w-14 h-14 rounded-full border-2 border-pink-500 object-cover"
              src={story.avatar}
              alt={story.username}
            />
            <span className="text-xs truncate mt-1 text-center">
              {story.username}
            </span>
          </div>
        ))}
      </div>
    </>
  );
};

export default StoriesRow;
