import { convertTo12HourFormat } from "@/utils/convertTo24HourFormat";

export const convertToScheduleByData = (data) =>
  data.map((schedule) => {
    const breakTimes = [];

    if (
      schedule.break1_start !== "00:00:00" &&
      schedule.break1_end !== "00:00:00"
    ) {
      breakTimes.push({
        break_start: convertTo12HourFormat(schedule.break1_start),
        break_end: convertTo12HourFormat(schedule.break1_end),
      });
      if (
        schedule.break2_start !== "00:00:00" &&
        schedule.break2_end !== "00:00:00"
      ) {
        breakTimes.push({
          break_start: convertTo12HourFormat(schedule.break2_start),
          break_end: convertTo12HourFormat(schedule.break2_end),
        });
      }
    }

    return {
      ...schedule,
      open: schedule.open === 1 ? true : false,
      end_time: convertTo12HourFormat(schedule.end_time),
      start_time: convertTo12HourFormat(schedule.start_time),
      break_times: breakTimes,
    };
  });