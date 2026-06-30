function ProfileCard({ profile }) {
  const initials = profile?.full_name
    ? profile.full_name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "U";

  return (
    <div className="bg-white rounded-[28px] shadow-md border border-gray-100 p-8 sticky top-8">

      {/* Avatar */}

      <div className="flex flex-col items-center">

        <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">

          {initials}

        </div>

        <h2 className="text-2xl font-bold mt-5 text-center">
          {profile.full_name}
        </h2>

        <p className="text-gray-500 mt-2 text-center leading-relaxed">
          {profile.bio}
        </p>

      </div>

      <hr className="my-8" />

      {/* Skills */}

      <div>

        <h3 className="font-semibold mb-4 text-gray-800">
          📚 Can Teach
        </h3>

        <div className="flex flex-wrap gap-2">

          {profile.teaches?.split(",").map((skill, index) => (

            <span
              key={index}
              className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
            >
              {skill.trim()}
            </span>

          ))}

        </div>

      </div>

      <div className="mt-8">

        <h3 className="font-semibold mb-4 text-gray-800">
          🎯 Wants To Learn
        </h3>

        <div className="flex flex-wrap gap-2">

          {profile.learns?.split(",").map((skill, index) => (

            <span
              key={index}
              className="bg-purple-50 border border-purple-200 text-purple-700 px-4 py-2 rounded-full text-sm font-medium"
            >
              {skill.trim()}
            </span>

          ))}

        </div>

      </div>

      <div className="mt-8">

        <h3 className="font-semibold mb-3">
          Experience
        </h3>

        <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
          {profile.experience}
        </span>

      </div>

      {/* Profile Strength */}

      <div className="mt-10">

        <div className="flex justify-between mb-3">

          <span className="font-semibold">
            Profile Strength
          </span>

          <span className="text-blue-600 font-bold">
            82%
          </span>

        </div>

        <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">

          <div className="h-full w-[82%] bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>

        </div>

      </div>

    </div>
  );
}

export default ProfileCard;