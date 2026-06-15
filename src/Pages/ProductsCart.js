import CartProduct from "../Components/CartProduct";
import CartTotal from "../Components/CartTotal";
function ProductsCart({ list, Remove }) {
    return (
        <div className="d-flex flex-column align-items-center">
            {list.map((product) => (
                <CartProduct
                    key={product.ID}
                    Name={product.Name}
                    Price={product.Price}
                    ImageLink={product.ImageLink}
                    ID={product.ID}
                    Remove={Remove}
                />
            ))}
            <CartTotal list={list} />
        </div>
    );
}
export default ProductsCart;
