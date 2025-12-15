import React from "react";

const Feed = () => {
  const posts = Array.from({ length: 5 }).map((_, i) => ({
    id: i + 1,
    username: `user${i + 1}`,
    caption: "This is a sample Instagram caption",
  }));
  return (
    <>
      <div className="flex flex-col gap-6 pb-20 max-w-md mx-auto">
        {posts.map((post) => (
          <div key={post.id} className="bg-white">
            {/* Post header */}
            <div className="flex items-center gap-3 px-4 py-2">
              <div className="w-8 h-8 rounded-full bg-gray-300" />
              <span className="font-semibold text-sm">{post.username}</span>
            </div>

            {/* Post image */}
            <div className="w-full aspect-square bg-gray-200" />

            {/* Actions */}
            <div className="flex items-center gap-4 px-4 py-2 text-xl">
              ♡ 💬 ✈
            </div>

            {/* Caption */}
            <div className="px-4 text-sm">
              <span className="font-semibold mr-1">{post.username}</span>
              {post.caption}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Feed;
