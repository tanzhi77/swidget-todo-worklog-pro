(function (global) {
  "use strict";

  // Published State Council holiday schedules. Unlisted years are not inferred.
  const schedules = {
    2025: {
      source: "https://www.gov.cn/zhengce/content/202411/content_6986382.htm",
      document: "国办发明电〔2024〕12号",
      periods: [
        ["元旦", "2025-01-01", "2025-01-01", []],
        ["春节", "2025-01-28", "2025-02-04", ["2025-01-26", "2025-02-08"]],
        ["清明节", "2025-04-04", "2025-04-06", []],
        ["劳动节", "2025-05-01", "2025-05-05", ["2025-04-27"]],
        ["端午节", "2025-05-31", "2025-06-02", []],
        ["国庆节、中秋节", "2025-10-01", "2025-10-08", ["2025-09-28", "2025-10-11"]],
      ],
    },
    2026: {
      source: "https://www.gov.cn/zhengce/content/202511/content_7047090.htm",
      document: "国办发明电〔2025〕7号",
      periods: [
        ["元旦", "2026-01-01", "2026-01-03", ["2026-01-04"]],
        ["春节", "2026-02-15", "2026-02-23", ["2026-02-14", "2026-02-28"]],
        ["清明节", "2026-04-04", "2026-04-06", []],
        ["劳动节", "2026-05-01", "2026-05-05", ["2026-05-09"]],
        ["端午节", "2026-06-19", "2026-06-21", []],
        ["中秋节", "2026-09-25", "2026-09-27", []],
        ["国庆节", "2026-10-01", "2026-10-07", ["2026-09-20", "2026-10-10"]],
      ],
    },
    2027: {
      source: "https://www.gov.cn/zhengce/content/202611/content_7085101.htm",
      document: "国办发明电〔2026〕10号",
      periods: [
        ["元旦", "2027-01-01", "2027-01-03", []],
        ["春节", "2027-02-05", "2027-02-13", ["2027-01-31", "2027-02-14"]],
        ["清明节", "2027-04-03", "2027-04-05", []],
        ["劳动节", "2027-05-01", "2027-05-05", ["2027-05-08"]],
        ["端午节", "2027-06-09", "2027-06-09", []],
        ["中秋节", "2027-09-15", "2027-09-15", []],
        ["国庆节", "2027-10-01", "2027-10-07", ["2027-09-26", "2027-10-09"]],
      ],
    },
  };

  function getDay(dateKey) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return null;
    const schedule = schedules[Number(dateKey.slice(0, 4))];
    if (!schedule) return null;
    for (const [name, start, end, workdays] of schedule.periods) {
      const working = workdays.includes(dateKey);
      if (working || (dateKey >= start && dateKey <= end)) {
        return {
          name, type: working ? "work" : "rest",
          label: working ? "班" : "休",
          description: name + (working ? "调休上班" : "放假"),
        };
      }
    }
    return null;
  }

  global.TodoHolidays = Object.freeze({
    getDay,
    getSource: (year) => schedules[year] ? { url: schedules[year].source, document: schedules[year].document } : null,
    years: Object.freeze(Object.keys(schedules).map(Number)),
  });
})(window);
