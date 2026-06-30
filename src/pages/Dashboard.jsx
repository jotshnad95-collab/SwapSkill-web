import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { Link } from "react-router-dom";

function Dashboard() {
  const [name, setName] = useState("");
  const [matchCount, setMatchCount] = useState(0);

  useEffect(() => {
    async function fetchProfile() {
      // Get logged in user
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      // Get latest profile
      const { data: profile, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (!error && profile) {
        setName(profile.full_name);

        // Fetch all profiles
        const { data: users } = await supabase
          .from("profiles")
          .select("id");

        if (users) {
          // Exclude current user's profile
          const count = users.filter((u) => u.id !== profile.id).length;
          setMatchCount(count);
        }
      }
    }

    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF8E7] py-12 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Welcome Card */}
        <div className="bg-white rounded-[28px] shadow-lg p-10">
            <div className="mt-4 inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
    🤖 AI Ready • {matchCount} Skill Matches Available
</div>

          <h1 className="text-4xl font-bold text-gray-900">
            Welcome{name ? `, ${name}` : ""}! 👋
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Ready to learn something new today?
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <Link
              to="/search"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              ✨ Find AI Matches
            </Link>

            <button
              onClick={() => alert("Edit Profile coming soon!")}
              className="border border-gray-300 px-8 py-3 rounded-xl hover:bg-gray-100 transition"
            >
              Edit Profile
            </button>

            <button
              onClick={() => alert("Messages coming soon!")}
              className="border border-gray-300 px-8 py-3 rounded-xl hover:bg-gray-100 transition"
            >
              Messages
            </button>

          </div>

        </div>

        {/* Stats */}

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-white rounded-3xl shadow-md p-8">

            <h3 className="text-gray-500 text-sm uppercase">
              Profile Completion
            </h3>

            <p className="text-4xl font-bold text-blue-600 mt-4">
              100%
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-md p-8">

            <h3 className="text-gray-500 text-sm uppercase">
              Skill Matches
            </h3>

            <p className="text-4xl font-bold text-green-600 mt-4">
              {matchCount}
            </p>

          </div>

          <div className="bg-white rounded-3xl shadow-md p-8">

            <h3 className="text-gray-500 text-sm uppercase">
              Experience
            </h3>

            <p className="text-4xl font-bold text-purple-600 mt-4">
              Intermediate
            </p>

          </div>

        </div>

        {/* Tips */}

        <div className="bg-white rounded-3xl shadow-md p-8 mt-10">

          <h2 className="text-2xl font-bold">
            Tips to Get Better Matches
          </h2>

          <ul className="mt-5 space-y-3 text-gray-600">

            <li>• Add more skills to your profile.</li>

            <li>• Keep your bio informative.</li>

            <li>• Add more skills you want to learn.</li>

            <li>• Connect with more learners.</li>

          </ul>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;