'use client';
import 'flowbite';

export default function SliderSecond() {
  return (
    <div className="second">
      <div id="double-image-carousel" className="relative w-full overflow-hidden" data-carousel="slide">
        <div className="relative min-h-[90vh] rounded-lg">
          {/* Slide 1 */}
          <div className="duration-700 ease-in-out flex flex-col md:flex-row" data-carousel-item="active">
            <div className="relative group w-full md:w-1/2 h-[90vh] overflow-hidden">
              <img src="/ZZ1.jpg" alt="ZZ1" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-start text-white text-left p-6 md:p-12">
                <div>
                  <h1 className="text-2xl md:text-4xl font-bold mb-4">Your Daily Glow</h1><br />
                  <p className="text-base md:text-lg leading-relaxed space-y-2">
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Skincare rituals that nourish and refresh.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Hydrate your skin every morning.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Feel confident in your natural glow.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Embrace radiance from within.</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="relative group w-full md:w-1/2 h-[90vh] overflow-hidden">
              <img src="/ZZ2.jpg" alt="ZZ2" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-start text-white text-left p-6 md:p-12">
                <div>
                  <h1 className="text-2xl md:text-4xl font-bold mb-4">Expert Care, Visible Results</h1><br />
                  <p className="text-base md:text-lg leading-relaxed space-y-2">
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Experience professional skincare techniques.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Revitalize tired and dull skin.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Achieve long-lasting clarity and glow.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Results that speak for themselves.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="hidden duration-700 ease-in-out flex flex-col md:flex-row" data-carousel-item>
            <div className="relative group w-full md:w-1/2 h-[90vh] overflow-hidden">
              <img src="/ZZ3.jpg" alt="ZZ3" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-start text-white text-left p-6 md:p-12">
                <div>
                  <h1 className="text-2xl md:text-4xl font-bold mb-4">Glow in the Wild</h1><br />
                  <p className="text-base md:text-lg leading-relaxed space-y-2">
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Nature’s essence for glowing skin.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Enriched with plant-based goodness.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Gentle care with powerful results.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Find your natural balance.</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="relative group w-full md:w-1/2 h-[90vh] overflow-hidden">
              <img src="/ZZ5.jpg" alt="ZZ5" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-start text-white text-left p-6 md:p-12">
                <div>
                  <h1 className="text-2xl md:text-4xl font-bold mb-4">Everyday Elegance</h1><br />
                  <p className="text-base md:text-lg leading-relaxed space-y-2">
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Redefine beauty with minimal effort.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Timeless charm in every detail.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Self-care for modern lifestyles.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Confidence, refined daily.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="hidden duration-700 ease-in-out flex flex-col md:flex-row" data-carousel-item>
            <div className="relative group w-full md:w-1/2 h-[90vh] overflow-hidden">
              <img src="/ZZ6.jpg" alt="ZZ6" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-start text-white text-left p-6 md:p-12">
                <div>
                  <h1 className="text-2xl md:text-4xl font-bold mb-4">Golden Drops of Care</h1><br />
                  <p className="text-base md:text-lg leading-relaxed space-y-2">
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Luxurious serums for deep hydration.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Strengthen skin with every drop.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Targeted solutions for daily care.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Glow that lasts all day.</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="relative group w-full md:w-1/2 h-[90vh] overflow-hidden">
              <img src="/ZZ7.jpg" alt="ZZ7" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-start text-white text-left p-6 md:p-12">
                <div>
                  <h1 className="text-2xl md:text-4xl font-bold mb-4">Balance Your Body & Mind</h1><br />
                  <p className="text-base md:text-lg leading-relaxed space-y-2">
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Harmony through mindful rituals.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Unwind and recharge with ease.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Inner calm reflects outer glow.</span><br />
                    <span className="block hover:border-b hover:border-white transition-all duration-300 ease-in-out">Elevate your everyday wellness.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

     
        <button
          type="button"
          className="absolute top-1/2 left-5 z-30 flex items-center justify-center h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/80 focus:outline-none"
          data-carousel-prev
        >
          ‹
        </button>
        <button
          type="button"
          className="absolute top-1/2 right-5 z-30 flex items-center justify-center h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/80 focus:outline-none"
          data-carousel-next
        >
          ›
        </button>
      </div>
    </div>
  );
}
