import { createSlice } from "@reduxjs/toolkit";

const loadState = () => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem("wishlist");
  return data ? JSON.parse(data) : [];
};

const saveState = (state) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("wishlist", JSON.stringify(state));
  }
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: loadState(),
  reducers: {
    toggleItem: (state, action) => {
      const exists = state.find(i => i.id === action.payload.id);
      let newState;
      if (exists) {
        newState = state.filter(i => i.id !== action.payload.id);
      } else {
        newState = [...state, action.payload];
      }
      saveState(newState);
      return newState;
    }
  }
});

export const { toggleItem } = wishlistSlice.actions;
export default wishlistSlice.reducer;