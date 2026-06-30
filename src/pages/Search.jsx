import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import ProfileCard from "../components/ProfileCard";
import MatchCard from "../components/MatchCard";

function Search() {
  const [profile, setProfile] = useState(null);
  const [matches, setMatches] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    // Logged in user's profile
    const { data: myProfile } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (!myProfile) return;

    setProfile(myProfile);

    // Get all profiles
    const { data: users } = await supabase
      .from("profiles")
      .select("*");

    const myTeach = myProfile.teaches
      ?.split(",")
      .map((s) => s.trim().toLowerCase()) || [];

    const myLearn = myProfile.learns
      ?.split(",")
      .map((s) => s.trim().toLowerCase()) || [];

    const scoredMatches = [];

    users.forEach((person) => {
      if (person.user_id === user.id) return;

      const teach = person.teaches
        ?.split(",")
        .map((s) => s.trim().toLowerCase()) || [];

      const learn = person.learns
        ?.split(",")
        .map((s) => s.trim().toLowerCase()) || [];

      let score = 0;

      // They teach what I want
      teach.forEach((skill) => {
        if (myLearn.includes(skill)) score += 50;
      });

      // They want what I teach
      learn.forEach((skill) => {
        if (myTeach.includes(skill)) score += 50;
      });

      if (score > 100) score = 100;

      if (score > 0) {
        scoredMatches.push({
          ...person,
          match: score,
        });
      }
    });

    scoredMatches.sort((a, b) => b.match - a.match);

    setMatches(scoredMatches);
  }

  const filteredMatches = matches.filter((user) => {
    if (!search) return true;

    const text = (
      (user.full_name || "") +
      " " +
      (user.teaches || "") +
      " " +
      (user.learns || "")
    ).toLowerCase();

    return text.includes(search.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-[#FFF8E7]">

      {/* Header */}

      <div className="max-w-7xl mx-auto px-8 pt-10">

        <div className="bg-white rounded-3xl shadow-lg px-10 py-8 flex flex-col md:flex-row justify-between items-center">

          <div>

            <h1 className="text-5xl font-bold">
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
              className="border rounded-xl px-5 py-3 w-72"
            />

            <button className="bg-blue-600 text-white px-6 rounded-xl">
              Search
            </button>

          </div>

        </div>

      </div>

      {/* Layout */}

      <div className="max-w-7xl mx-auto px-8 py-10">

        <div className="grid lg:grid-cols-[300px_1fr] gap-8">

          <div>

            {profile && (
              <ProfileCard profile={profile} />
            )}

          </div>

          <div>

            <div className="flex justify-between items-center mb-8">

              <div>

                <h2 className="text-4xl font-bold">
                  AI Recommended Matches
                </h2>

                <p className="text-gray-500 mt-2">
                  Based on your skills and interests.
                </p>

              </div>

              <div className="bg-green-100 text-green-700 px-6 py-3 rounded-full font-semibold">

                {filteredMatches.length} Matches Found

              </div>

            </div>

            {filteredMatches.length === 0 ? (

              <div className="bg-white rounded-3xl shadow-lg p-12 text-center">

                <h2 className="text-3xl font-bold">
                  No Compatible Matches
                </h2>

                <p className="text-gray-500 mt-3">
                  No users currently match your skills.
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