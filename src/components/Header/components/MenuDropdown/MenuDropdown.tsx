import { getForecastLinks, navLinks } from "@components/Header/config";
import styles from "./menuDropdown.module.scss";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@store/store";
import type { Dispatch, SetStateAction } from "react";

const MenuDropdown = ({
  setActiveDropdown,
}: {
  setActiveDropdown: Dispatch<SetStateAction<boolean>>;
}) => {
  const { cityUrl } = useSelector((state: RootState) => state.geo);
  const config = getForecastLinks(cityUrl);

  return (
    <div className={styles.dropdown_menu}>
      <div className={styles.nav_link_dropdown}>
        {navLinks.map(({ link, title, id }) => (
          <Link
            to={link}
            key={id}
            onClick={() => setActiveDropdown((prev) => !prev)}
          >
            {title}
          </Link>
        ))}
      </div>
      {config.map(({ link, title, id }) => (
        <Link
          to={link}
          key={id}
          onClick={() => setActiveDropdown((prev) => !prev)}
        >
          {title}
        </Link>
      ))}
    </div>
  );
};

export default MenuDropdown;
