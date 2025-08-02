export default function Footer() {
  return (
    <footer className="bg-pink-100 text-gray-800 pt-12 pb-6 px-6 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

        {/* About Us */}
        <div>
          <h2 className="text-xl font-bold text-pink-700 mb-4">About Beauty Bliss</h2>
          <p className="text-sm">
            Beauty Bliss is your one-stop destination for high-quality skincare,
            makeup, and wellness products. Our mission is to help you feel confident and beautiful in your own skin.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold text-pink-700 mb-4">Quick Links</h2>
          <ul className="text-sm space-y-2">
            <li><a href="/searchproduct" className="hover:text-pink-600">Home</a></li>
            <li><a href="/items" className="hover:text-pink-600">carts</a></li>
            <li><a href="/about" className="hover:text-pink-600">All Product</a></li>
            <li><a href="/login" className="hover:text-pink-600">Login</a></li>
            <li><a href="#" className="hover:text-pink-600">FAQs</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-bold text-pink-700 mb-4">Contact Us</h2>
          <p className="text-sm">123 Beauty Street, Glow City, Glamourland</p>
          <p className="text-sm mt-2">Phone: +1 (123) 456-7890</p>
          <p className="text-sm">Email: support@beautybliss.com</p>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-xl font-bold text-pink-700 mb-4">Subscribe</h2>
          <p className="text-sm mb-3">Get updates on new products and special offers.</p>
          <form className="flex flex-col space-y-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <button
              type="submit"
              className="bg-pink-600 hover:bg-pink-700 text-white py-2 rounded"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="border-t border-pink-300 pt-6 flex flex-col md:flex-row items-center justify-between text-sm">
        <p>&copy; {new Date().getFullYear()} Beauty Bliss. All rights reserved.</p>
        <div className="flex space-x-4 mt-3 md:mt-0">
          <a href="#" className="hover:text-pink-600">Facebook</a>
          <a href="#" className="hover:text-pink-600">Instagram</a>
          <a href="#" className="hover:text-pink-600">Twitter</a>
        </div>
      </div>
    </footer>
  );
}
