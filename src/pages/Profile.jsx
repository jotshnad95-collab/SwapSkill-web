import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";

function Profile() {
    const [fullName, setFullName] = useState("");
const [bio, setBio] = useState("");
const [teaches, setTeaches] = useState("");
const [learns, setLearns] = useState("");
const [experience, setExperience] = useState("");
const navigate = useNavigate();
const handleSave = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    alert("Please log in again.");
    return;
  }

  const { error } = await supabase
    .from("profiles")
    .insert([
      {
        full_name: fullName,
        bio: bio,
        teaches: teaches,
        learns: learns,
        experience: experience,
      },
    ]);

  if (error) {
    alert(error.message);
  } else {
    navigate("/dashboard");
  }
};
  return (
    <div className="min-h-screen bg-[#FFF8E7] flex justify-center items-center px-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-10">

        <h1 className="text-4xl font-bold text-center mb-2">
          Complete Your Profile
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Tell us a little about yourself.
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
  placeholder="Tell others about yourself..."
  rows="4"
  value={bio}
  onChange={(e) => setBio(e.target.value)}
  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
/>

</div>
<div className="mb-5">
  <label className="block font-semibold mb-2">
    Skills I Can Teach
  </label>

  <input
    type="text"
    placeholder="e.g. Python, UI Design, Guitar"
    value={teaches}
    onChange={(e) => setTeaches(e.target.value)}
    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <p className="text-sm text-gray-500 mt-2">
    Separate multiple skills with commas.
  </p>
</div>
<div className="mb-5">
  <label className="block font-semibold mb-2">
    Skills I Want to Learn
  </label>

  <input
    type="text"
    placeholder="e.g. React, Public Speaking, Photoshop"
    value={learns}
    onChange={(e) => setLearns(e.target.value)}
    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <p className="text-sm text-gray-500 mt-2">
    Separate multiple skills with commas.
  </p>
</div>
<div className="mb-5">
  <label className="block font-semibold mb-2">
    Experience Level
  </label>

  <select
    value={experience}
    onChange={(e) => setExperience(e.target.value)}
    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    <option>Select your level</option>
    <option>Beginner</option>
    <option>Intermediate</option>
    <option>Advanced</option>
  </select>
</div>
<button
  onClick={handleSave}
  className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition mt-4"
>
  Save Profile
</button>

      </div>
    </div>
  );
}

export default Profile;