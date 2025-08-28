import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

export const Navbar = () => {
  return (
    <div>
      <nav className={styles.nav}>
        <Link to="/Modelo">Modelo </Link>
        <Link to="/Sql">Sql </Link>
      </nav>
    </div>
  );
};
