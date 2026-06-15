import Product from "../Components/Product";
function ProductList({ list, Add }) {
    if (list.length !== 0) {
        return (
            <div >
                {list.map((product) => (
                    <Product
                        key={product.ID}
                        Name={product.Name}
                        Price={product.Price}
                        ImageLink={product.ImageLink}
                        Description={product.Description}
                        ID={product.ID}
                        Add={Add}
                    />
                ))}
            </div>
        );
    } else {
        return (<h3 className="text-danger">Seznam položek ist prázdný :(</h3>);
    }
}
export default ProductList;
