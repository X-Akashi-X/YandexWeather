import { FreeMode } from "swiper/modules";
import styles from "./detailsDateAndTabs.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { detailsTabs } from "./config";
import { setActiveTab } from "@store/slices/detailsSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@store/store";

const DetailsDateAndTabs = ({
  activeTab,
  periodTitle,
}: {
  activeTab: string;
  periodTitle: string;
}) => {
  const config = detailsTabs;
  const dispatch: AppDispatch = useDispatch();

  return (
    <section className={styles.section_wrapper}>
      <h2>Погода на {periodTitle}</h2>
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
