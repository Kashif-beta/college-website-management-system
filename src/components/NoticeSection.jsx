function NoticeSection() {
  const notices = [
    "Admissions Open for 2026",
    "Semester Examination Schedule Released",
    "Annual Cultural Fest Registration Started",
  ];

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Latest Notices
        </h2>

        <div className="space-y-4">
          {notices.map((notice, index) => (
            <div
              key={index}
              className="bg-white border-l-4 border-blue-600 p-5 shadow-md rounded"
            >
              {notice}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NoticeSection;