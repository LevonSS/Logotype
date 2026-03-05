import { menuData } from "../../utils/constants";
import Logo from "../logo/Logo";
import styles from "./Menu.module.scss";
import MenuItem from "./menuItem/MenuItem";

interface Props {
  showMobileMenu: boolean;
  onShowMobileMenu: (value: boolean | ((prev: boolean) => boolean)) => void;
}

const Menu = ({ showMobileMenu, onShowMobileMenu }: Props) => {
  return (
    <nav
      className={`${styles.container} ${
        showMobileMenu ? styles.showMobileMenu : ""
      }`}
    >
      <div className={styles.menuContainer}>
        <div className={styles.menuContainer__mobile}>
          <Logo />
          <span
            className={styles.menuContainer__mobile__close}
            onClick={() => onShowMobileMenu((prev) => !prev)}
          >
            &nbsp;
          </span>
        </div>
        <ul className={styles.menu}>
          {menuData.map((item) => (
            <MenuItem key={item.id} {...item} />
          ))}
        </ul>
      </div>
      <div
        className={styles.container__overlay}
        onClick={() => onShowMobileMenu(false)}
      ></div>
    </nav>
  );
};

export default Menu;
