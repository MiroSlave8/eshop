import { NavLink } from "react-router-dom";
function Navigation() {
    return (
        <div >
            <nav>
            <NavLink className="nav-link" activeClassName="active" to="/productspage">Domeček</NavLink>
            <form className="d-flex gap-4">
                <input type="text" id="searchName" placeholder="Co hledáte?" className="form-control" />
                <input type="number" id="priceLow" placeholder="Cena od" className="form-control" />
                <input type="number" id="priceHigh" placeholder="Cena do" className="form-control" />
                <input type="submit" value="Vyhledat" className="btn btn-success" />
            </form>
            <NavLink className="nav-link" activeClassName="active" to="/productscart">Košíček ;)</NavLink>
            </nav>
        </div>
    );
}
export default Navigation;
