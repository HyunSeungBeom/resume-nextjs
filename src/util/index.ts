// 'YYYY-MM'을 0년 1월부터 센 달 번호로 바꾼다.
const toMonthIndex = (yearMonth: string) => {
  const [year, month] = yearMonth.split('-').map(Number);
  return year * 12 + (month - 1);
};

// 경력마다 시작 달과 끝 달을 모두 세서 더한다(2023-01 ~ 2024-11은 23개월).
// endedAt이 없으면 재직 중이므로 이번 달까지 센다.
export const calculateTotalExperience = (
  list: { startedAt: string; endedAt?: string }[],
  now: Date = new Date()
) => {
  const thisMonth = now.getFullYear() * 12 + now.getMonth();
  const totalMonths = list.reduce((sum, { startedAt, endedAt }) => {
    const end = endedAt ? toMonthIndex(endedAt) : thisMonth;
    return sum + (end - toMonthIndex(startedAt) + 1);
  }, 0);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) return `총 ${months}개월`;
  return months === 0 ? `총 ${years}년` : `총 ${years}년 ${months}개월`;
};

export const formatPeriod = (startedAt: string, endedAt?: string) =>
  `${startedAt} ~ ${endedAt ?? '현재'}`;
