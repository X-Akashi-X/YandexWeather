import styles from "./detailsTimelineFewType.module.scss";
import type { ReactNode } from "react";

const DetailsTimelineFewType = ({
  children,
  title,
  ref,
}: {
  children: ReactNode;
  title: string;
  ref: React.RefObject<HTMLDivElement | null>;
}) => {
  return (
    <div className={styles.main_wrapper} ref={ref}>
      <h3>{title}</h3>
      <div className={styles.value_wrapper}>{children}</div>
    </div>
  );
};

export default DetailsTimelineFewType;
