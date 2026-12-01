import type { DetailsTimelineFewTypeProps } from "@ts/props";
import styles from "./detailsTimelineFewType.module.scss";

const DetailsTimelineFewType = ({
  children,
  title,
  ref,
}: DetailsTimelineFewTypeProps) => {
  return (
    <div className={styles.main_wrapper} ref={ref}>
      <h3>{title}</h3>
      <div className={styles.value_wrapper}>{children}</div>
    </div>
  );
};

export default DetailsTimelineFewType;
