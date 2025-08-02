'use client';
import Navbar from '@/components/Navbar';
import Slider from '@/components/Slider';
import SliderSecond from '@/components/SliderSecond';
import Third from '@/components/Third';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Slider />
      <SliderSecond />
      <Third />
      <Footer />
    </div>
  );
}
