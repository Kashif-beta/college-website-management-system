import { FaBuilding, FaBook, FaLaptopCode, FaFutbol } from "react-icons/fa";

function CampusHighlights() {
  const highlights = [
    {
      icon: <FaBuilding size={40} />,
      title: "Modern Campus",
      description: "State-of-the-art infrastructure and classrooms.",
    },
    {
      icon: <FaBook size={40} />,
      title: "Smart Library",
      description: "Thousands of books and digital resources.",
    },
    {
      icon: <FaLaptopCode size={40} />,
      title: "Computer Labs",
      description: "Advanced labs with modern technology.",
    },
    {
      icon: <FaFutbol size={40} />,
      title: "Sports Facilities",
      description: "Indoor and outdoor sports activities.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Campus Highlights
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 text-center"
            >
              <div className="text-blue-600 flex justify-center mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CampusHighlights;