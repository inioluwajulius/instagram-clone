import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const INITIAL_SUGGESTIONS = [
  { id: 1, name: "Nadine", username: "nadine.design", avatar: "https://i.pravatar.cc/150?img=1" },
  { id: 2, name: "SGAG", username: "sgag.official", avatar: "https://i.pravatar.cc/150?img=2" },
  { id: 3, name: "TechBro", username: "techbro.js", avatar: "https://i.pravatar.cc/150?img=3" },
  { id: 4, name: "Emma", username: "emma_watson", avatar: "https://i.pravatar.cc/150?img=4" },
  { id: 5, name: "JohnDoe", username: "john.doe", avatar: "https://i.pravatar.cc/150?img=5" },
]

const Suggestions = () => {
  const [suggestions, setSuggestions] = useState(INITIAL_SUGGESTIONS)
  const [following, setFollowing] = useState([])

  const toggleFollow = id => {
    if (following.includes(id)) {
      setFollowing(prev => prev.filter(userId => userId !== id))
    } else {
      setFollowing(prev => [...prev, id])
    }
  }

  return (
    <div className="pt-6 px-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4 cursor-pointer">
          <img src="https://i.pravatar.cc/150?img=99" alt="My Profile" className="w-12 h-12 rounded-full border border-white/10" />
          <div>
            <p className="font-bold text-14">Inioluwa</p>
            <p className="text-gray-500 text-12">inioluwa.dev</p>
          </div>
        </div>
        <button className="text-primary font-bold text-12 hover:text-white transition-colors">Switch</button>
      </div>

      <div className="flex justify-between mb-4">
        <span className="text-14 font-semibold text-gray-400">Suggested for you</span>
        <button className="text-white text-12 font-bold hover:text-gray-300 transition-colors">See All</button>
      </div>

      <div className="flex flex-col gap-4">
        <AnimatePresence>
          {suggestions.map(user => {
            const isFollowing = following.includes(user.id)

            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3 cursor-pointer group">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <p className="text-14 font-semibold group-hover:text-gray-300 transition-colors">
                      {user.username}
                    </p>
                    <p className="text-12 text-gray-500">Suggested for you</p>
                  </div>
                </div>

                <button
                  onClick={() => toggleFollow(user.id)}
                  className={`text-12 font-bold transition-colors ${
                    isFollowing ? 'text-white hover:text-gray-400' : 'text-primary hover:text-white'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      <div className="mt-8 text-12 text-gray-600 leading-relaxed">
        <p className="cursor-pointer hover:underline mb-4">
          About • Help • Press • API • Jobs • Privacy • Terms • Locations • Language
        </p>
        <p>© 2026 INSTAGRAM CLONE BY INIOLUWA</p>
      </div>
    </div>
  )
}

export default Suggestions
