import Link from 'next/link';
import { FaGithub, FaLink } from 'react-icons/fa';
import Payload from '@/payload';
import { Title, Divider } from './base';
import { Descriptions, PeriodHeading, Skills } from './Position';

export const Project = () => {
  const { list } = Payload.project;

  return (
    <div className="relative mt-14">
      <Title title="PROJECT" />
      {list.map((item, index) => {
        const last = list.length - 1;
        return (
          <div key={item.title} className="mt-5">
            <PeriodHeading
              startedAt={item.startedAt}
              endedAt={item.endedAt}
              name={item.title}
            />
            <div className="flex flex-col gap-y-1 my-3 md:pl-[165px] text-[16px] font-semibold">
              <span className="text-gray-400 italic">{item.summary}</span>
              {/* 인쇄본에서도 주소가 보이도록 링크 글자는 주소 그대로 둔다 */}
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                {item.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-blue300 break-all"
                  >
                    {link.label === 'GitHub' ? (
                      <FaGithub className="shrink-0" />
                    ) : (
                      <FaLink className="shrink-0" />
                    )}
                    {link.href.replace(/^https?:\/\//, '')}
                  </Link>
                ))}
              </div>
            </div>
            <Descriptions descriptions={item.descriptions} />
            <Skills skillKeywords={item.skillKeywords} />
            {last !== index && <Divider className="my-4" />}
          </div>
        );
      })}
    </div>
  );
};
