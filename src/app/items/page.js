'use client';
import { useEffect, useState } from 'react';

export default function Items() {
  const [carts, setCarts] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/carts')
      .then((res) => res.json())
      .then((data) => {
        const firstCart = data.carts.slice(0, 1); 
      setCarts(firstCart);
      })
      .catch((err) => {
        console.error('Error fetching carts', err);
      });
  }, []);

  const increaseQty = (cartIndex, productIndex) => {
    const newCarts = [...carts];
    const product = newCarts[cartIndex].products[productIndex];
    product.quantity += 1;
    product.total = product.price * product.quantity;
    product.discountedPrice =
      product.total * (1 - product.discountPercentage / 100);
    setCarts(newCarts);
  };

  const decreaseQty = (cartIndex, productIndex) => {
    const newCarts = [...carts];
    const product = newCarts[cartIndex].products[productIndex];
    if (product.quantity > 1) {
      product.quantity -= 1;
      product.total = product.price * product.quantity;
      product.discountedPrice =
        product.total * (1 - product.discountPercentage / 100);
      setCarts(newCarts);
    }
  };

  const removeItem = (cartIndex, productIndex) => {
    const newCarts = [...carts];
    newCarts[cartIndex].products.splice(productIndex, 1);
    setCarts(newCarts);
  };

  return (
    <div className="min-h-screen bg-pink-700 py-10 px-5 text-white">
      <h1 className="font-bold text-3xl text-center text-amber-100 mb-10">
        Shopping Cart
      </h1>

      {carts.map((cart, cartIndex) => (
        <div
          key={cart.id}
          className="bg-white text-black rounded-lg p-6 max-w-4xl mx-auto shadow-lg"
        >
          <h2 className="text-xl font-bold mb-4">Cart #{cart.id}</h2>

          {cart.products.map((product, productIndex) => (
            <div
              key={product.id}
              className="flex items-center justify-between border-b py-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-16 h-16 rounded object-cover"
                />
                <div>
                  <p className="font-semibold">{product.title}</p>
                  <p className="text-sm text-gray-500">
                    ${product.price.toFixed(2)} each
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => decreaseQty(cartIndex, productIndex)}
                  className="bg-gray-200 px-2 rounded hover:bg-gray-300"
                >
                  −
                </button>
                <span className="font-semibold">{product.quantity}</span>
                <button
                  onClick={() => increaseQty(cartIndex, productIndex)}
                  className="bg-gray-200 px-2 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="font-semibold">
                  ${(product.total).toFixed(2)}
                </p>
                <p className="text-sm text-green-600">
                  After Discount: ${(
                    product.total *
                    (1 - product.discountPercentage / 100)
                  ).toFixed(2)}
                </p>
              </div>

              <button
                onClick={() => removeItem(cartIndex, productIndex)}
                className="text-red-600 text-lg hover:text-red-800"
              >
                🗑️
              </button>
            </div>
          ))}

          <div className="text-right mt-6">
            <p className="font-bold text-lg">
              Cart Total: ${cart.total.toFixed(2)}
            </p>
            <p className="text-green-700 font-semibold">
              Discounted Total: ${cart.discountedTotal.toFixed(2)}
            </p>
          </div>

          <div className="mt-6 text-center">
            <button className="bg-yellow-400 text-black px-6 py-2 rounded font-bold hover:bg-yellow-500 transition">
              Proceed to Pay
            </button>
          </div>
        </div>



         




      ))}
    </div>
  );
}
