const images = [
  "/images/gallery/1.jpg",
  "/images/gallery/2.jpg",
  "/images/gallery/3.jpg",
  "/images/gallery/4.jpg",
  "/images/gallery/5.jpg",
  "/images/gallery/6.jpg",
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-24">
      <div className="mb-12 px-6">
        <p className="text-xs uppercase tracking-[4px] text-gray-500">Gallery</p>
        <h2 className="mt-3 text-5xl">Workshop Moments</h2>
      </div>

      <div className="grid grid-cols-2 gap-2 px-2">
        {images.map((image) => (
          <img key={image} src={image} className="aspect-square object-cover" alt="" />
        ))}
      </div>
    </section>
  );
}
