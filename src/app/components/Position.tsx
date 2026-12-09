import { Description } from '@/payload/experience';
import { formatPeriod } from '@/util';

// 경력의 회사 줄과 개인 프로젝트의 이름 줄. endedAt이 없으면 '현재'로 보인다.
export const PeriodHeading = ({
  startedAt,
  endedAt,
  name,
}: {
  startedAt: string;
  endedAt?: string;
  name: string;
}) => (
  <div className="flex flex-col items-start text-start md:pl-[100px] md:flex-row md:text-left">
    <span className="mr-3 text-[24px] text-gray-500 font-semibold">
      {formatPeriod(startedAt, endedAt)}
    </span>
    <span className="font-semibold text-[24px]">{name}</span>
  </div>
);

export const Position = ({
  startedAt,
  endedAt,
  title,
  descriptions,
  skillKeywords,
}: {
  startedAt: string;
  endedAt?: string;
  title: string;
  descriptions: Description[];
  skillKeywords: string[];
}) => (
  <>
    {/* 모바일에서 제목이 두 줄로 넘어가도 왼쪽에 붙도록 text-left */}
    <div className="flex flex-col my-3 md:flex-row items-start text-left md:pl-[165px]">
      <span className="mr-3 text-gray-500 text-[16px] font-semibold ">
        {formatPeriod(startedAt, endedAt)}
      </span>
      <span className="flex text-[16px] text-gray-400 font-semibold items-center italic">
        {title}
      </span>
    </div>
    <Descriptions descriptions={descriptions} />
    <Skills skillKeywords={skillKeywords} />
  </>
);

export const Descriptions = ({
  descriptions,
}: {
  descriptions: Description[];
}) => (
  <div className="flex flex-col gap-y-3">
    {descriptions.map((description, index) => (
      <div key={index} className="md:ml-[300px] text-[16px]">
        {typeof description === 'string' ? (
          <li>{description}</li>
        ) : (
          <div>
            <li>{description.main}</li>
            <div className="flex flex-col gap-y-3 mt-3">
              {description.sub.map((subItem, subIndex) => (
                <li
                  key={subIndex}
                  className="px-8 "
                  style={{ listStyleType: 'circle' }}
                >
                  {subItem}
                </li>
              ))}
            </div>
          </div>
        )}
      </div>
    ))}
  </div>
);

export const Skills = ({ skillKeywords }: { skillKeywords: string[] }) => {
  return (
    <div className="flex flex-wrap mt-3 md:pl-[320px]">
      {skillKeywords.map((skill, index) => (
        <span
          key={index}
          className="flex h-[20px] text-center items-center justify-center bg-gray-500 text-white rounded-md px-1.5 py-1 text-xs font-bold mr-2 mb-2"
        >
          {skill}
        </span>
      ))}
    </div>
  );
};
