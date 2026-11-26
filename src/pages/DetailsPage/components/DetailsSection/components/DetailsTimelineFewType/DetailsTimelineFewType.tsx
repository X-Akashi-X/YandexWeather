import type { TwoWeekDayData } from "@ts/weather";

const DetailsTimelineFewType = ({
  data,
  title,
}: {
  data: TwoWeekDayData;
  title: string;
}) => {
  return (
    <div>
      <p>{title}</p>
      <div>
        <p>{data.date}км</p>
      </div>
    </div>
  );
};

export default DetailsTimelineFewType;
