import { useSelector, useDispatch } from "react-redux";
import { updateQuantity, removeItem } from "../slices/cartSlice";

export default function Cart() {
  const cartItems = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-gray-100">
        Cart
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-300">
          Your cart is empty.
        </p>
      ) : (
        cartItems.map(item => (
          <div
            key={item.id}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md mb-6"
          >
            <h2 className="text-gray-800 dark:text-gray-100 font-semibold mb-4">
              {item.title}
            </h2>

            <div className="flex items-center gap-4">
              <input
                type="number"
                value={item.quantity}
                min="1"
                onChange={(e) =>
                  dispatch(
                    updateQuantity({
                      id: item.id,
                      quantity: Number(e.target.value)
                    })
                  )
                }
                className="border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-lg px-3 py-1 w-20"
              />

              <button
                onClick={() => dispatch(removeItem(item.id))}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}