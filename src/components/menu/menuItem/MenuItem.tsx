import { SubMenuItem } from "../../../types";
import styles from "./MenuItem.module.scss";

interface Props {
  title: string;
  subMenu?: SubMenuItem[];
}

const MenuItem = ({ title, subMenu }: Props) => {
  return (
    <li className={styles.menuItem}>
      <span>{title}</span>

      {subMenu && subMenu.length > 0 && (
        <ul className={styles.menuItem__submenu}>
          {subMenu.map((subItem) => (
            <li
              className={styles.menuItem__submenu__menuItem}
              key={subItem.title}
            >
              <span>{subItem.title}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export default MenuItem;
