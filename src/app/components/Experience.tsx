'use client';

import { useEffect, useState } from 'react';
import Payload from '@/payload';
import { Title, Badge, Divider } from './base';
import { PeriodHeading, Position } from './Position';
import { calculateTotalExperience } from '@/util';

export const Experience = () => {
  const { list } = Payload.experience;
  const [totalExperience, setTotalExperience] = useState<string>('');

  // 재직 중인 경력은 이번 달까지 세므로, 빌드한 날이 아니라 보는 날 기준으로 브라우저에서 계산한다.
  useEffect(() => {
    const experience = calculateTotalExperience(list);
    setTotalExperience(experience);
  }, [list]);

  return (
    <div className="relative mt-14">
      <div className="flex items-end">
        <Title title="EXPERIENCE" className="leading-none relative" />
        <Badge text={totalExperience} className="ml-2" />
      </div>
      {list.map((item, index) => {
        const last = list.length - 1;
        return (
          <div key={index} className="mt-5">
            <PeriodHeading
              startedAt={item.startedAt}
              endedAt={item.endedAt}
              name={item.company}
            />
            <div className="flex flex-col">
              {item.positions.map((position, positionIndex) => (
                <Position
                  key={positionIndex}
                  startedAt={position.startedAt}
                  endedAt={position.endedAt}
                  title={position.title}
                  descriptions={position.descriptions}
                  skillKeywords={position.skillKeywords}
                />
              ))}
            </div>
            {last !== index && <Divider className="my-4" />}
          </div>
        );
      })}
    </div>
  );
};
