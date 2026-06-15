function CartProduct({ Name, Price, ImageLink, ID, Remove }) {
    return (
        <div className="border border-primary rounded-3 p-3 mb-3 mt-3 shadow-sm row">
            <br />
            <hr />
            <div className="col-9 row">
                <img src={ImageLink} alt="" height="40px" />
                <h4>{Name}</h4>
                <p><b>{Price}</b> ČK</p>
            </div>
            <div className="col-3">
                <button onClick={() => Remove(ID)} className="btn">Remove</button>
            </div>
        </div>
    );
}
export default CartProduct;
