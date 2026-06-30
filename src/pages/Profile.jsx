import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [profileId, setProfileId] = useState(null);

  const [fullName, setFullName] = useState("");
  const [bio, setBio] = useState("");
  const [teaches, setTeaches] = useState("");
  const [learns, setLearns] = useState("");
  const [experience, setExperience] = useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (data) {
      setProfileId(data.id);
      setFullName(data.full_name || "");
      setBio(data.bio || "");
      setTeaches(data.teaches || "");
      setLearns(data.learns || "");
      setExperience(data.experience || "");
    }
  }

  async function handleSave() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please log in again.");
      return;
    }

    if (profileId) {
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: fullName,
          bio,
          teaches,
          learns,
          experience,
        })
        .eq("id", profileId);

      if (error) {
        alert(error.message);
        return;
      }

      navigate("/dashboard");
    } else {
      const { error } = await supabase
        .from("profiles")
        .insert([
          {
            user_id: user.id,
            full_name: fullName,
            bio,
            teaches,
            learns,
            experience,
          },
        ]);

      if (error) {
        alert(error.message);
        return;
      }

      navigate("/dashboard");
    }
  }

  return (
    <div className="min-h-screen bg-[#FFF8E7] flex justify-center items-center px-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-10">

        <h1 className="text-4xl font-bold text-center mb-2">
          {profileId ? "Edit Your Profile" : "Complete Your Profile"}
        </h1>

        <p className="text-center text-gray-500 mb-8">
          {profileId
            ? "Update your information."
            : "Tell us a little about yourself."}
        </p>

        <div className="mb-5">
          <label className="block font-semibold mb-2">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-5">
          <label className="block font-semibold mb-2">
            Bio
          </label>

          <textarea
            rows="4"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell others about yourself..."
            className="w-full border border-gray-300 rounded-xl px-4 py-3 resize-none"
          />
        </div>

        <div className="mb-5">
          <label className="block font-semibold mb-2">
            Skills I Can Teach
          </label>

          <input
            value={teaches}
            onChange={(e) => setTeaches(e.target.value)}
            placeholder="Python, React..."
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
          />
        </div>

        <div className="mb-5">
          <label className="block font-semibold mb-2">
            Skills I Want To Learn
          </label>

          <input
            value={learns}
            onChange={(e) => setLearns(e.target.value)}
            placeholder="Machine Learning..."
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
          />
        </div>

        <div className="mb-5">
          <label className="block font-semibold mb-2">
            Experience
          </label>

          <select
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
          >
            <option value="">Select your level</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
        >
          {profileId ? "Update Profile" : "Save Profile"}
        </button>

      </div>
    </div>
  );
}

export default Profile;