import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [matchCount, setMatchCount] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      navigate("/");
      return;
    }

    // Fetch THIS user's profile
    const { data: myProfile, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (error || !myProfile) {
      navigate("/profile");
      return;
    }

    setProfile(myProfile);

    // Count everyone except yourself
    const { data: users } = await supabase
      .from("profiles")
      .select("id,user_id");

    if (users) {
      setMatchCount(
        users.filter((u) => u.user_id !== user.id).length
      );
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF8E7] py-12 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Welcome Card */}

        <div className="bg-white rounded-[28px] shadow-lg p-10">

          <h1 className="text-4xl font-bold text-gray-900">
            Welcome{profile ? `, ${profile.full_name}` : ""}! 👋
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

            <Link
              to="/profile"
              className="border border-gray-300 px-8 py-3 rounded-xl hover:bg-gray-100 transition"
            >
              Edit Profile
            </Link>

            <button
              onClick={() => alert("Messaging feature coming soon!")}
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
              {profile?.experience}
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
            <li>• Add skills you want to learn.</li>
            <li>• Complete your profile for better matches.</li>

          </ul>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;