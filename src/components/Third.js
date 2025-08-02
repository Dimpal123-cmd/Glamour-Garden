'use client';
import 'flowbite';

export default function Third() {
  return (
    <div className="bg-pink-50 w-full min-h-screen flex flex-col md:flex-row items-center justify-center p-6">
      <div className="w-full md:w-1/2 p-4">
        <img
          src="/PP1.jpg"
          alt="Beauty Product"
          className="rounded-lg shadow-lg w-full h-auto object-cover"
        />
      </div>

     
      <div className="w-full md:w-1/2 p-4">
        <h2 className="text-3xl font-bold text-pink-700 mb-4">
          Discover True Beauty
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          Indulge in our exclusive collection of skincare and beauty products designed
          to enhance your natural glow. From nourishing serums to luxurious moisturizers,
          each product is crafted with love and care. Feel confident, radiant, and
          effortlessly beautiful every day.
        </p>
        <button className="mt-6 bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 px-6 rounded shadow">
          Shop Now
        </button>
      </div>

    </div>
  );
}
