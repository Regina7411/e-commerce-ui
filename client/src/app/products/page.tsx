import ProductsList from "@/components/ProductsList";

const ProductsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) => {
  const { category = "" } = await searchParams;

  return (
    <div className="">
      <ProductsList category={category} params="products" />
    </div>
  );
};

export default ProductsPage;




