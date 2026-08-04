function EventSection() {
  const events = [
    {
      title: "Annual Cultural Fest",
      date: "15 March 2027",
    },
    {
      title: "National Hackathon",
      date: "20 April 2027",
    },
    {
      title: "Placement Drive",
      date: "10 May 2027",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Upcoming Events
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-3">
                {event.title}
              </h3>

              <p className="text-gray-600">
                {event.date}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EventSection;