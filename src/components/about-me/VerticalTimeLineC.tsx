import type { TimeLineType } from "../../data/dataTimeLine";
import pkg from "react-vertical-timeline-component";
const { VerticalTimeline, VerticalTimelineElement } = pkg;
import "react-vertical-timeline-component/style.min.css";
const VerticalTimeLineC = ({ data }: { data: TimeLineType[] }) => {
  return (
    <VerticalTimeline>
      {data.map(({ title, subtitle, description, date, icon }, index) => (
        <VerticalTimelineElement
          key={index + Date.now()}
          contentStyle={{
            background: "#1d1836",
            color: "#fff",
            boxShadow: "none",
            borderColor: "white",
            borderTop: "3px",
            borderStyle: "solid",
          }}
          contentArrowStyle={{ borderRight: "7px solid  #232631" }}
          date={date}
          iconStyle={{ background: "#383E56", color: "#fff" }}
          icon={
            <div className="flex justify-center items-center w-full h-full">
              <img
                src={icon}
                alt="image card"
                width={200}
                height={200}
                className="w-[100%] h-[100%] object-contain rounded-full"
              />
            </div>
          }
        >
          <h3 className="text-xl font-bold">{title}</h3>
          <h4 className="text-sm italic">{subtitle}</h4>
          <div className="border-b-2 my-1 border-gray-700"></div>
          <p>{description}</p>
        </VerticalTimelineElement>
      ))}
    </VerticalTimeline>
  );
};

export default VerticalTimeLineC;
