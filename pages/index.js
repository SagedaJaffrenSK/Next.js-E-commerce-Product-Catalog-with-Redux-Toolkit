import axios from "axios";
import Link from "next/link";

export async function getServerSideProps() {
  const res = await axios.get(process.env.NEXT_PUBLIC_API_URL + "/products?limit=4");
  return { props: { products: res.data } };
}

export default function Home({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map(product => (
        <Link key={product.id} href={`/products/${product.id}`}>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition p-5 cursor-pointer">
            
            <img
              src={product.image}
              alt={product.title}
              className="h-40 mx-auto object-contain mb-4"
            />

            <h2 className="font-semibold text-gray-800 dark:text-gray-100 text-sm mb-2 line-clamp-2">
              {product.title}
            </h2>

            <p className="text-blue-600 dark:text-blue-400 font-bold">
              ${product.price}
            </p>

          </div>
        </Link>
      ))}
    </div>
  );
}