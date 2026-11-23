import DetailsDaysGroup from "../DetailsDaysGroup/DetailsDaysGroup";
import styles from "./detailsRideSection.module.scss";

const DetailsRideSection = () => {
  return (
    <section className={styles.section_wrapper}>
      <DetailsDaysGroup />
    </section>
  );
};

export default DetailsRideSection;
