import DetailedForecast from "@components/DetailedForecast/DetailedForecast";
import styles from "./mainTenDaysSection.module.scss";
import Arrow from "@assets/icons/arrowMore.svg";
import { Link } from "react-router-dom";
import useServices from "@services/useServices";

const TenDaysForecastSection = () => {
  const { getAdvancedTenDaysData } = useServices();

  return (
    <section className={styles.section_wrapper}>
      <DetailedForecast data={getAdvancedTenDaysData} isTo={true} />
      <button>
        <Link to="/">
          Прогноз на месяц <img src={Arrow} alt="Стрелка" />
        </Link>
      </button>
    </section>
  );
};

export default TenDaysForecastSection;
