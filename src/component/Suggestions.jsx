import { useEffect, useState } from "react"
import { X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

const INITIAL_SUGGESTIONS = [
  { id: 1, name: "Nadine", avatar: "https://placekitten.com/200/200" },
  { id: 2, name: "SGAG", avatar: "https://placehold.co/200x200/2563eb/ffffff" },
  { id: 3, name: "TechBro", avatar: "https://placehold.co/200x200/000000/ffffff" },
  { id: 4, name: "Emma", avatar: "https://placekitten.com/200/201" },
  { id: 5, name: "JohnDoe", avatar: "https://placekitten.com/200/202" },
  { id: 6, name: "JaneSmith", avatar: "https://placekitten.com/200/203" },
  { id: 7, name: "David", avatar: "https://placekitten.com/200/204" },
  { id: 8, name: "Alice", avatar: "https://placekitten.com/200/205" },
]

const Suggestions = () => {
  const [suggestions, setSuggestions] = useState(INITIAL_SUGGESTIONS)

  const [following, setFollowing] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("following")) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem("following", JSON.stringify(following))
  }, [following])

  const removeSuggestion = id => {
    setSuggestions(prev => prev.filter(user => user.id !== id))
  }

  const followUser = id => {
    if (following.includes(id)) return
    setFollowing(prev => [...prev, id])
  }

  const unfollowUser = id => {
    setFollowing(prev => prev.filter(userId => userId !== id))
  }

  return (
    <div className="px-4 py-3">
      <div className="flex justify-between mb-2 text-sm text-gray-500">
        <span>Suggested for you</span>
        <button className="text-blue-500 font-medium">See all</button>
      </div>

      <div className="flex gap-3 overflow-x-scroll md:overflow-x-hidden md:flex-wrap snap-x snap-mandatory">
        <AnimatePresence>
          {suggestions.map(user => {
            const isFollowing = following.includes(user.id)

            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.15 }}
                className="relative min-w-[140px] md:min-w-[180px] border rounded-xl p-3 flex flex-col items-center bg-white snap-start"
              >
                <button
                  onClick={() => removeSuggestion(user.id)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-black"
                  aria-label="Remove suggestion"
                >
                  <X size={14} />
                </button>

                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover mb-2"
                />

                <p className="text-sm font-medium mb-2 truncate w-full text-center">
                  {user.name}
                </p>

                {!isFollowing ? (
                  <button
                    onClick={() => followUser(user.id)}
                    className="w-full py-1.5 rounded-lg text-sm text-white bg-blue-500 active:scale-95 transition-all duration-200"
                    aria-label={`Follow ${user.name}`}
                  >
                    Follow
                  </button>
                ) : (
                  <button
                    onClick={() => unfollowUser(user.id)} // Ensure the button can be clicked
                    className="w-full py-1.5 rounded-lg text-sm border text-gray-700 transition-all duration-200"
                    aria-label={`Unfollow ${user.name}`}
                  >
                    Unfollow
                  </button>
                )}
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Suggestions
