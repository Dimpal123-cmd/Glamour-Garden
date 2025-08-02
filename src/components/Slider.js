'use client';
import 'flowbite';

export default function SliderSecond() {
  return (
    <div className="second w-full overflow-hidden">
      <div id="double-image-carousel" className="relative w-full" data-carousel="slide">
        <div className="relative w-full min-h-[90vh]">

          {/* Slide 1 */}
          <div className="duration-700 ease-in-out w-full min-h-[90vh]" data-carousel-item="active">
            <img
              src="/NX1.jpg"
              alt="NX1"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40 p-4">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Glow Naturally</h1>
              <p className="text-xl md:text-2xl">Discover skincare that loves your skin back.</p>
              <p className="text-lg mt-2">Explore our botanical range</p>
            </div>
          </div>

          {/* Repeat for slides 2–5 */}
          <div className="hidden duration-700 ease-in-out w-full min-h-[90vh]" data-carousel-item>
            <img src="/NX2.jpg" alt="NX2" className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40 p-4">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">Beauty in Every Shade</h1>
              <p className="text-xl md:text-2xl">Inclusive makeup for every skin tone.</p>
              <p className="text-lg mt-2">Find your perfect match</p>
            </div>
          </div>

          {/* More slides... */}
        </div>

        <button
          type="button"
          className="absolute top-1/2 left-5 z-30 flex items-center justify-center h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/80"
          data-carousel-prev
        >
          ‹
        </button>
        <button
          type="button"
          className="absolute top-1/2 right-5 z-30 flex items-center justify-center h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/80"
          data-carousel-next
        >
          ›
        </button>
      </div>
    </div>
  );
}
