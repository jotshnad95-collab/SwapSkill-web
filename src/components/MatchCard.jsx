import { useState } from "react";

function MatchCard({ user }) {
  // Temporary random match percentage
  const match = Math.floor(Math.random() * 21) + 80;

  const [showProfile, setShowProfile] = useState(false);

  const initials = user?.full_name
    ? user.full_name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "U";

  return (
    <>
      <div className="bg-white rounded-[28px] shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 border border-gray-100">

        {/* Top Section */}

        <div className="flex justify-between items-start">

          <div className="flex gap-5">

            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-md">
              {initials}
            </div>

            <div>

              <h2 className="text-2xl font-bold text-gray-900">
                {user.full_name}
              </h2>

              <p className="text-gray-500 mt-2 leading-relaxed max-w-md">
                {user.bio}
              </p>

            </div>

          </div>

          <div className="flex flex-col items-end">

            <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-5 py-2 rounded-full text-sm font-semibold shadow">
              ⭐ {match}% Match
            </span>

            <span className="text-xs text-gray-400 mt-2">
              AI Recommended
            </span>

          </div>

        </div>

        <div className="border-t border-gray-200 my-8"></div>

        {/* Skills */}

        <div>

          <h3 className="font-semibold text-gray-800 mb-4">
            📚 Can Teach
          </h3>

          <div className="flex flex-wrap gap-2 mb-7">

            {user.teaches?.split(",").map((skill, index) => (
              <span
                key={index}
                className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
              >
                {skill.trim()}
              </span>
            ))}

          </div>

          <h3 className="font-semibold text-gray-800 mb-4">
            🎯 Wants To Learn
          </h3>

          <div className="flex flex-wrap gap-2">

            {user.learns?.split(",").map((skill, index) => (
              <span
                key={index}
                className="bg-purple-50 border border-purple-200 text-purple-700 px-4 py-2 rounded-full text-sm font-medium"
              >
                {skill.trim()}
              </span>
            ))}

          </div>

        </div>

        {/* Buttons */}

        <div className="grid grid-cols-3 gap-3 mt-10">

          <button
            onClick={() => setShowProfile(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl hover:opacity-90 transition font-medium"
          >
            View Profile
          </button>

          <button
            onClick={() =>
              alert("Skill Swap request feature coming soon!")
            }
            className="border-2 border-blue-600 text-blue-600 py-3 rounded-xl hover:bg-blue-50 transition font-medium"
          >
            Request Swap
          </button>

          <button
            onClick={() =>
              alert("Chat feature coming soon!")
            }
            className="border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition font-medium"
          >
            💬 Chat
          </button>

        </div>

      </div>

      {/* Profile Modal */}

      {showProfile && (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 px-4">

          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-8 relative">

            <button
              onClick={() => setShowProfile(false)}
              className="absolute top-5 right-6 text-2xl text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <div className="flex flex-col items-center">

              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-3xl font-bold shadow-lg">
                {initials}
              </div>

              <h2 className="text-3xl font-bold mt-5">
                {user.full_name}
              </h2>

              <p className="text-gray-500 mt-3 text-center">
                {user.bio}
              </p>

            </div>

            <div className="mt-8">

              <h3 className="font-semibold mb-3">
                📚 Skills I Can Teach
              </h3>

              <div className="flex flex-wrap gap-2">

                {user.teaches?.split(",").map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-full text-sm"
                  >
                    {skill.trim()}
                  </span>
                ))}

              </div>

            </div>

            <div className="mt-8">

              <h3 className="font-semibold mb-3">
                🎯 Skills I Want To Learn
              </h3>

              <div className="flex flex-wrap gap-2">

                {user.learns?.split(",").map((skill, index) => (
                  <span
                    key={index}
                    className="bg-purple-50 border border-purple-200 text-purple-700 px-4 py-2 rounded-full text-sm"
                  >
                    {skill.trim()}
                  </span>
                ))}

              </div>

            </div>

            <div className="mt-8 flex justify-between items-center">

              <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-medium">
                {user.experience}
              </span>

              <span className="bg-yellow-100 text-yellow-700 px-5 py-2 rounded-full font-medium">
                ⭐ {match}% Match
              </span>

            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">

              <button
                onClick={() => alert("Chat feature coming soon!")}
                className="bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
              >
                💬 Chat
              </button>

              <button
                onClick={() =>
                  alert("Skill Swap request feature coming soon!")
                }
                className="border border-blue-600 text-blue-600 py-3 rounded-xl hover:bg-blue-50 transition"
              >
                🔄 Request Swap
              </button>

            </div>

          </div>

        </div>

      )}
    </>
  );
}

export default MatchCard;