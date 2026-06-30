import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import hero from "../assets/hero.svg";

function Home() {
  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <Navbar />

      <section className="max-w-7xl mx-auto px-8 py-20 flex flex-col md:flex-row items-center justify-between">

  {/* Left Side */}
  <div className="md:w-1/2 text-center md:text-left">
    <h1 className="text-6xl font-extrabold text-gray-900 leading-tight">
      Exchange Skills,
      <br />
      Not Money.
    </h1>

    <p className="mt-6 text-lg text-gray-600 max-w-xl">
      SkillSwap connects people who want to teach with those eager to learn,
      making education more accessible through meaningful skill exchange.
    </p>

    <div className="mt-8 flex justify-center md:justify-start gap-4">
      <Link
  to="/login"
  className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition"
>
  Get Started
</Link>

      <button className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100">
        Learn More
      </button>
    </div>
  </div>

  {/* Right Side */}
  <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
    <img
      src={hero}
      alt="Hero Illustration"
      className="w-[500px]"
    />
  </div>

</section>
    </div>
  );
}

export default Home;