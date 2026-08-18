import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <NavLink to="/" end className={({ isActive }) => (isActive ? styles.active : "")}>
        Início
      </NavLink>
      <NavLink to="/sobre" className={({ isActive }) => (isActive ? styles.active : "")}>
        Sobre
      </NavLink>
      <NavLink to="/portfolio" className={({ isActive }) => (isActive ? styles.active : "")}>
        Portfólio
      </NavLink>
    </nav>
  );
}

export default Navbar;