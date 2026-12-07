import { FreeMode } from "swiper/modules";
import styles from "./detailsDateAndTabs.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { detailsTabs } from "./config";
import { setActiveTab } from "@store/slices/detailsSlice";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@store/store";
import { selectVisibleHourlyDays } from "@store/selectors/detailsSelectors";
import useServices from "@services/useServices";
import type { DetailsPeriod } from "@ts/weather";
import HomeTabletButton from "@components/HomeTabletButton/HomeTabletButton";

const DetailsDateAndTabs = ({
  activeTab,
  validPeriod,
}: {
  activeTab: string;
  validPeriod: DetailsPeriod;
}) => {
  const config = detailsTabs;
  const dispatch: AppDispatch = useDispatch();
  const { getTwoWeekHourlyData } = useServices();

  const visibleHourlyDays = useSelector((state: RootState) =>
    selectVisibleHourlyDays(state, {
      data: getTwoWeekHourlyData.twoWeeks,
      period: validPeriod,
    }),
  );

  return (
    <section className={styles.section_wrapper}>
      <HomeTabletButton
        style={{
          position: "relative",
          marginBottom: "10px",
          left: "-15px",
          top: "-5px",
        }}
      />
      <h2>Погода на {visibleHourlyDays?.periodTitle}</h2>
      <Swiper
        modules={[FreeMode]}
        slidesPerView="auto"
        spaceBetween={32}
        freeMode={true}
        touchRatio={1}
        className={styles.nav_wrapper}
      >
        {config.map(({ title, id }) => (
          <SwiperSlide
            className={`${styles.nav_item} ${activeTab === id ? styles.active : ""}`}
            onClick={() => dispatch(setActiveTab(id))}
            key={id}
          >
            {title}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default DetailsDateAndTabs;
