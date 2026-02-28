import "../styles/globals.css";
import { Provider } from "react-redux";
import store from "../store";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "../components/Layout";
import { useEffect } from "react";

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    
    window.getCartState = () => store.getState().cart;
    window.getWishlistState = () => store.getState().wishlist;

    let lastToastMessage = null;

    const originalToast = toast.success;
    toast.success = (message, options) => {
      lastToastMessage = message;
      return originalToast(message, options);
    };

    window.getLastToastMessage = () => lastToastMessage;
  }, []);

  return (
    <Provider store={store}>
      <Layout>
        <Component {...pageProps} />
        <ToastContainer position="top-right" autoClose={2000} />
      </Layout>
    </Provider>
  );
}

export default MyApp;