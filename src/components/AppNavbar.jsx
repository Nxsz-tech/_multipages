import { NavLink } from "react-router-dom";
import { Button } from "react-bootstrap";

const AppNavbar = ({ Products, carts, setToken }) => {
    return (
        <div className="d-flex justify-content-center gap-2 my-3">

            <NavLink to="/home">
                {({ isActive }) => (
                    <Button variant={isActive ? "primary" : "outline-primary"}>
                        Home
                    </Button>
                )}
            </NavLink>

            <NavLink to="/calculator">
                {({ isActive }) => (
                    <Button variant={isActive ? "primary" : "outline-primary"}>
                        Calculator
                    </Button>
                )}
            </NavLink>

            <NavLink to="/animation">
                {({ isActive }) => (
                    <Button variant={isActive ? "primary" : "outline-primary"}>
                        Animation
                    </Button>
                )}
            </NavLink>

            <NavLink to="/components">
                {({ isActive }) => (
                    <Button variant={isActive ? "primary" : "outline-primary"}>
                        Components
                    </Button>
                )}
            </NavLink>

            <NavLink to="/todos">
                {({ isActive }) => (
                    <Button variant={isActive ? "primary" : "outline-primary"}>
                        Todos
                    </Button>
                )}
            </NavLink>

            <NavLink to="/products">
                {({ isActive }) => (
                    <Button variant={isActive ? "primary" : "outline-primary"}>
                        Products ({Products.length})
                    </Button>
                )}
            </NavLink>

            <NavLink to="/carts">
                {({ isActive }) => (
                    <Button
                        variant={isActive ? "primary" : "outline-primary"}
                        className="position-relative"
                    >
                        Carts
                        {carts.length > 0 && (
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                {carts.length < 10 ? carts.length : '9+'}
                                <span className="visually-hidden">unread messages</span>
                            </span>
                        )}
                    </Button>
                )}
            </NavLink>
        
            <button className="btn btn-outline-danger" style={{marginLeft: '1rem'}} onClick={() => {setToken('')}}>
                Logout
            </button>

        </div>
    );
};

export default AppNavbar;