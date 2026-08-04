import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1562774053-701939374585')",
      }}
    >
      {/* Premium Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col justify-center items-center min-h-screen text-center text-white px-6">

        <p className="uppercase tracking-[6px] text-[var(--gold)] mb-4 animate-fade-in">
          Excellence • Innovation • Leadership
        </p>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl max-w-5xl leading-tight animate-fade-in-up">
          Shaping Leaders.
          <br />
          Advancing
          <span className="gold-shimmer">
            {" "}Innovation
          </span>
          .
        </h1>

        <p className="text-lg md:text-2xl text-gray-200 max-w-3xl mt-8 mb-10 animate-fade-in-up">
          Empowering students with world-class education,
          cutting-edge research opportunities, and a culture
          of excellence that prepares them for global success.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-5 animate-fade-in-up">

          <Link
            to="/admissions"
            className="bg-[var(--gold)] text-[var(--ink)] px-8 py-4 rounded-lg font-bold shadow-xl hover:scale-105"
          >
            Apply Now
          </Link>

          <Link
            to="/courses"
            className="border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[var(--ink)]"
          >
            Explore Courses
          </Link>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-20 animate-fade-in-up">

          <div>
            <h2 className="font-num text-4xl text-[var(--gold)] font-bold">
              5000+
            </h2>
            <p className="text-gray-200 mt-2">
              Students
            </p>
          </div>

          <div>
            <h2 className="font-num text-4xl text-[var(--gold)] font-bold">
              200+
            </h2>
            <p className="text-gray-200 mt-2">
              Faculty
            </p>
          </div>

          <div>
            <h2 className="font-num text-4xl text-[var(--gold)] font-bold">
              50+
            </h2>
            <p className="text-gray-200 mt-2">
              Courses
            </p>
          </div>

          <div>
            <h2 className="font-num text-4xl text-[var(--gold)] font-bold">
              95%
            </h2>
            <p className="text-gray-200 mt-2">
              Placement Rate
            </p>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 text-white animate-bounce text-3xl">
          ↓
        </div>

      </div>
    </section>
  );
}

export default HeroSection;