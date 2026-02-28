import axios from "axios";
import Head from "next/head";
import { useDispatch } from "react-redux";
import { addItem } from "../../slices/cartSlice";
import { toggleItem } from "../../slices/wishlistSlice";
import { toast } from "react-toastify";

export async function getServerSideProps(context) {
  const { id } = context.params;

  try {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/products/${id}`,
      { timeout: 5000 }
    );

    return {
      props: { product: res.data }
    };
  } catch (error) {
    console.error("API ERROR:", error.message);

    return {
      notFound: true
    };
  }
}

export default function ProductDetail({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addItem(product));
    toast.success("Item added to cart!");
  };

  const handleWishlist = () => {
    dispatch(toggleItem(product));
  };

  return (
    <div className="p-6">
      <Head>
        <title>{product.title}</title>
        <meta name="description" content={product.description} />
      </Head>

      <h1 data-testid="product-title" className="text-2xl font-bold">
        {product.title}
      </h1>
      <p data-testid="product-price">${product.price}</p>
      <p data-testid="product-description">{product.description}</p>

      <button
        data-testid="add-to-cart-button"
        onClick={handleAddToCart}
        className="bg-green-500 text-white px-4 py-2 mr-2"
      >
        Add to Cart
      </button>

      <button
        data-testid="add-to-wishlist-button"
        onClick={handleWishlist}
        className="bg-pink-500 text-white px-4 py-2"
      >
        Add to Wishlist
      </button>
    </div>
  );
}