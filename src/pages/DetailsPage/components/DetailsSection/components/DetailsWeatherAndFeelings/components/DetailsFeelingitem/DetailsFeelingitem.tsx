import styles from "./detailsFeelingitem.module.scss";
import { Link } from "react-router-dom";
import StatusArc from "@components/StatusArc/StatusArc";
import type { roadFeelingItemsObjectRef } from "@ts/props";
import Arrow from "@assets/icons/arrowMore.svg";

const DetailsFeelingitem = ({ data }: roadFeelingItemsObjectRef) => {
  const { img, category, title, text, number, link } = data;

  return (
    <Link to={link} className={styles.feelings_item}>
      <div className={styles.forecast_wrapper}>
        <div className={styles.category_wrapper}>
          {img ? (
            <img className={styles.img_moon} src={img} alt={title} />
          ) : (
            <p>{number}</p>
          )}
          {category && (
            <div className={styles.status_wrapper}>
              <StatusArc category={category} />
            </div>
          )}
        </div>
        <div className={styles.title_wrapper}>
          <h4>{title}</h4>
          <p>{text}</p>
        </div>
      </div>
      <img src={Arrow} alt="arrow" className={styles.arrow} />
    </Link>
  );
};

export default DetailsFeelingitem;
