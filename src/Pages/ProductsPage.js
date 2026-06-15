import ProductList from "../Components/ProductList";
function ProductsPage({list, Add}) {
    return(
        <div>
            <h3>Sigma</h3>
            <ProductList list={list} Add={Add} />
        </div>
    )
}
export default ProductsPage;