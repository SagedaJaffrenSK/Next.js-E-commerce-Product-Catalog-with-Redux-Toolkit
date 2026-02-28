import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../slices/cartSlice";
import wishlistReducer from "../slices/wishlistSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer
  }
});

// Persist cart to localStorage
if (typeof window !== "undefined") {
  const savedCart = localStorage.getItem("cart");
  if (savedCart) {
    store.dispatch({
      type: "cart/setCart",
      payload: JSON.parse(savedCart)
    });
  }

  store.subscribe(() => {
    localStorage.setItem("cart", JSON.stringify(store.getState().cart));
  });
}

export default store;