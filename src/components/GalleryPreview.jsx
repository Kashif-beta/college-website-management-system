function GalleryPreview() {
  const images = [
    "https://picsum.photos/400?1",
    "https://picsum.photos/400?2",
    "https://picsum.photos/400?3",
    "https://picsum.photos/400?4",
    "https://picsum.photos/400?5",
    "https://picsum.photos/400?6",
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Campus Gallery
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt="Gallery"
              className="rounded-xl shadow-lg hover:scale-105 transition duration-300"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default GalleryPreview;