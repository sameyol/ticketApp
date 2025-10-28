import { Link } from "react-router-dom";
import hero from "../../assets/hero.png";

export default function LandingPage() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden">
        <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-32 flex flex-col md:flex-row items-center justify-between">
          {/* Decorative Circles */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200 rounded-full blur-2xl opacity-40"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-blue-300 rounded-full blur-2xl opacity-50"></div>

          {/* Text Section */}
          <div className="z-10 md:w-1/2 text-center md:text-left space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold text-blue-700 leading-tight">
              Simplify Ticket Management
            </h1>
            <p className="text-lg text-gray-600 max-w-md mx-auto md:mx-0">
              Organize, track, and resolve issues seamlessly with TicketEase,
              your all-in-one solution for smarter workflow and faster results.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
              <Link
                to="/auth/login"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition"
              >
                Login
              </Link>
              <Link
                to="/auth/signup"
                className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* Illustration */}
          <div className="z-10 md:w-1/2 mt-10 md:mt-0 flex justify-center">
            <img
              src={hero}
              alt="TicketEase dashboard illustration"
              className="w-full max-w-md"
            />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            className="w-full h-40 md:h-52"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              fill="#bfdbfe"
              fillOpacity="1"
              d="M0,192L40,202.7C80,213,160,235,240,240C320,245,400,235,480,224C560,213,640,203,720,186.7C800,171,880,149,960,160C1040,171,1120,213,1200,218.7C1280,224,1360,192,1400,176L1440,160L1440,320L0,320Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="relative bg-white max-w-[1440px] mx-auto px-6 md:px-12 py-20 grid gap-10 md:grid-cols-3">
        {[
          {
            icon: "🎯",
            title: "Organize Efficiently",
            desc: "Group and manage tickets with ease for better productivity.",
          },
          {
            icon: "📈",
            title: "Monitor Progress",
            desc: "Track ticket status in real-time with smart visual indicators.",
          },
          {
            icon: "🚀",
            title: "Resolve Faster",
            desc: "Automate responses and close tickets quicker than ever.",
          },
        ].map((feature, i) => (
          <div
            key={i}
            className="bg-blue-50 rounded-2xl shadow-md hover:shadow-xl transition p-8 text-center"
          >
            <div className="text-5xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-blue-700 mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
