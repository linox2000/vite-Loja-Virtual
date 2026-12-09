import "./navigation.styles.scss";
import { Link } from "react-router-dom";
import Logo from "../../assets/crown.svg";
import { Outlet } from "react-router-dom";
import { Fragment,useContext } from "react";
import { UserContext } from "../../context/user-context.component";

const Navigation = () => {
  const {currentUser}=useContext(UserContext)


  return (
    <Fragment>
      <div className="navigation">
        <Link to='/' className="logo-container">
          <img src={Logo} className="nav-link" />
        </Link>
        <div className="nav-links-container">
          <Link className="nav-link" to="/shop">
            SHOP
          </Link>
          <Link className="nav-link" to="/auth">
            SIGN IN
          </Link>
        </div>
      </div>
      <Outlet />
    </Fragment>
  );
};

export default Navigation;
