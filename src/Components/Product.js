function Product({ Name, Price, Description, ImageLink, ID, Add }) {
    return (
        <div className="border border-primary rounded-3 p-3 mb-3 mt-3 shadow-sm row">
            <br />
            <hr />
            <div className="col-9 row">
                <img src={ImageLink} alt="" height="180px" />
                <h4>{Name}</h4>
                <p>{Description}</p>
                <p><b>{Price}</b> czk</p>
            </div>
            <div className="col-3">
                <button onClick={() => Add(ID)} className="btn">🛒</button>
            </div>
        </div>
    );
}
export default Product;
