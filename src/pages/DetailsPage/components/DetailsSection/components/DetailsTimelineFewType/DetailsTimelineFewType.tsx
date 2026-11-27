import styles from "./detailsTimelineFewType.module.scss";
import type { ReactNode } from "react";

const DetailsTimelineFewType = ({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) => {
  return (
    <div className={styles.main_wrapper}>
      <h3>{title}</h3>
      <div className={styles.value_wrapper}>{children}</div>
    </div>
  );
};

export default DetailsTimelineFewType;
