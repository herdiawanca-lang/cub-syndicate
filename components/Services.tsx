const services = [
  {
    title: "Full Restoration",
    image: "/images/service-restoration.jpg",
    desc: "Complete frame-off restoration with attention to every detail.",
  },
  {
    title: "Engine Rebuild",
    image: "/images/service-engine.jpg",
    desc: "Precision rebuilding for reliable performance and longevity.",
  },
  {
    title: "Professional Detailing",
    image: "/images/service-detailing.jpg",
    desc: "Premium finishing to keep every classic looking its best.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#f8f6f2] py-20">
      <div className="px-6">
        <p className="text-xs tracking-[4px] text-gray-500">OUR SERVICES</p>
        <h2 className="mt-2 text-4xl font-bold">Built With Precision</h2>
      </div>

      <div className="mt-12 space-y-12">
        {services.map((item) => (
          <div key={item.title}>
            <img src={item.image} alt={item.title} className="h-[260px] w-full object-cover" />
            <div className="px-6 pt-6">
              <h3 className="text-3xl font-bold">{item.title}</h3>
              <p className="mt-4 leading-7 text-gray-600">{item.desc}</p>
              <button className="mt-6 font-semibold">Learn More →</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
