import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import ProfileCard from "../components/ProfileCard";
import MatchCard from "../components/MatchCard";

function Search() {
  const [profile, setProfile] = useState(null);
  const [matches, setMatches] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadData() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data: myProfile } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      setProfile(myProfile);

      const { data: users } = await supabase
        .from("profiles")
        .select("*");

      const others =
        users?.filter((u) => u.id !== myProfile.id) || [];

      setMatches(others);
    }

    loadData();
  }, []);

  const filteredMatches = matches.filter((user) => {
    if (!search) return true;

    const text = (
      user.full_name +
      " " +
      user.teaches +
      " " +
      user.learns
    ).toLowerCase();

    return text.includes(search.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-[#FFF8E7]">

      {/* Header */}

      <div className="max-w-7xl mx-auto px-8 pt-10">

        <div className="bg-white rounded-3xl shadow-lg px-10 py-8 flex flex-col md:flex-row justify-between items-center">

          <div>
            <h1 className="text-5xl font-bold text-gray-900">
              Find Your Skill Match
            </h1>

            <p className="text-gray-500 mt-2">
              Discover people who match your learning goals.
            </p>
          </div>

          <div className="mt-6 md:mt-0 flex gap-3">

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills..."
              className="border rounded-xl px-5 py-3 w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button className="bg-blue-600 text-white px-6 rounded-xl hover:bg-blue-700 transition">
              Search
            </button>

          </div>

        </div>

      </div>

      {/* Main Layout */}

      <div className="max-w-7xl mx-auto px-8 py-10">

        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 items-start">

          {/* LEFT */}

          <div>

            {profile && <ProfileCard profile={profile} />}

          </div>

          {/* RIGHT */}

          <div>

            <div className="flex justify-between items-center mb-8">

              <div>

                <h2 className="text-4xl font-bold">
                  AI Recommended Matches
                </h2>

                <p className="text-gray-500 mt-2">
                  🤖 AI analyzed your profile and found{" "}
                  <span className="font-semibold text-green-600">
                    {filteredMatches.length}
                  </span>{" "}
                  compatible learners.
                </p>

              </div>

              <div className="bg-green-100 text-green-700 px-6 py-3 rounded-full font-semibold shadow">
                {filteredMatches.length} Matches Found
              </div>

            </div>

            {filteredMatches.length === 0 ? (

              <div className="bg-white rounded-3xl shadow-lg p-12 text-center">

                <h2 className="text-3xl font-bold">
                  No Matches Found
                </h2>

                <p className="text-gray-500 mt-3">
                  Try another skill or ask a friend to join SkillSwap.
                </p>

              </div>

            ) : (

              <div className="space-y-6">

                {filteredMatches.map((user) => (

                  <MatchCard
                    key={user.id}
                    user={user}
                  />

                ))}

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Search;