import { Check } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="bg-white py-24">
      <img
        src="/images/workshop.jpg"
        alt="Cub Syndicate Workshop"
        className="h-[320px] w-full object-cover"
      />
      <div className="mt-12 px-6">
        <p className="text-xs tracking-[4px] text-gray-500">ABOUT US</p>
        <h2 className="mt-3 text-4xl font-bold leading-tight">Crafting Timeless Honda Classics.</h2>
        <p className="mt-8 text-gray-600 leading-8">
          Cub Syndicate Motorcycle is a workshop dedicated to the restoration, preservation, and mechanical rebuilding of classic Honda Cub motorcycles. Every build is driven by passion, precision, and respect for the heritage of these iconic machines.
        </p>
        <div className="mt-10 space-y-5">
          <div className="flex items-center gap-3">
            <Check size={18} />
            <span>Authentic</span>
          </div>
          <div className="flex items-center gap-3">
            <Check size={18} />
            <span>Precision</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Timeless</span>
          </div>
        </div>
      </div>
    </section>
  );
}
