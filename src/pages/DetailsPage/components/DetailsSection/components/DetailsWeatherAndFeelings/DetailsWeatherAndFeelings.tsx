import styles from "./detailsWeatherAndFeelings.module.scss";
import { getDetailsFeelingsConfig } from "./config";
import type { TwoWeekDayData } from "@ts/weather";
import DetailsFeelingitem from "./components/DetailsFeelingitem/DetailsFeelingitem";
import { useSelector } from "react-redux";
import type { RootState } from "@store/store";

const DetailsWeatherAndFeelings = ({
  activeDay,
}: {
  activeDay: TwoWeekDayData;
}) => {
  const { cityUrl } = useSelector((state: RootState) => state.geo);
  const config = getDetailsFeelingsConfig(activeDay, cityUrl);

  return (
    <section className={styles.section_wrapper}>
      {config.map((item) => (
        <DetailsFeelingitem data={item} key={item.id} />
      ))}
    </section>
  );
};

export default DetailsWeatherAndFeelings;
