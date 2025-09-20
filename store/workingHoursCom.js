import { defineStore } from "pinia";
import moment from "moment";

export const useWorkingHoursComStore = defineStore("workingHoursCom", () => {
  const { $toast } = useNuxtApp();
  const workingHoursInfo = ref([
    {
      open: true,
      day: "monday",
      day_no: 1,
      start_time: "12:00 AM",
      end_time: "11:30 PM",
      break_times: [],
    },
    {
      open: true,
      day: "tuesday",
      day_no: 2,
      start_time: "12:00 AM",
      end_time: "11:30 PM",
      break_times: [],
    },
    {
      open: true,
      day: "wednesday",
      day_no: 3,
      start_time: "12:00 AM",
      end_time: "11:30 PM",
      break_times: [],
    },
    {
      open: true,
      day: "thursday",
      day_no: 4,
      start_time: "12:00 AM",
      end_time: "11:30 PM",
      break_times: [],
    },
    {
      open: true,
      day: "friday",
      day_no: 5,
      start_time: "12:00 AM",
      end_time: "11:30 PM",
      break_times: [],
    },
    {
      open: true,
      day: "saturday",
      day_no: 6,
      start_time: "12:00 AM",
      end_time: "11:30 PM",
      break_times: [],
    },
    {
      open: true,
      day: "sunday",
      day_no: 0,
      start_time: "12:00 AM",
      end_time: "11:30 PM",
      break_times: [],
    },
  ]);

  const timesItems = ref(["12:00 AM", "12:10 AM", "12:20 AM", "12:30 AM", "12:40 AM", "12:50 AM", "01:00 AM", "01:10 AM", "01:20 AM", "01:30 AM", "01:40 AM", "01:50 AM", "02:00 AM", "02:10 AM", "02:20 AM", "02:30 AM", "02:40 AM", "02:50 AM", "03:00 AM", "03:10 AM", "03:20 AM", "03:30 AM", "03:40 AM", "03:50 AM", "04:00 AM", "04:10 AM", "04:20 AM", "04:30 AM", "04:40 AM", "04:50 AM", "05:00 AM", "05:10 AM", "05:20 AM", "05:30 AM", "05:40 AM", "05:50 AM", "06:00 AM", "06:10 AM", "06:20 AM", "06:30 AM", "06:40 AM", "06:50 AM", "07:00 AM", "07:10 AM", "07:20 AM", "07:30 AM", "07:40 AM", "07:50 AM", "08:00 AM", "08:10 AM", "08:20 AM", "08:30 AM", "08:40 AM", "08:50 AM", "09:00 AM", "09:10 AM", "09:20 AM", "09:30 AM", "09:40 AM", "09:50 AM", "10:00 AM", "10:10 AM", "10:20 AM", "10:30 AM", "10:40 AM", "10:50 AM", "11:00 AM", "11:10 AM", "11:20 AM", "11:30 AM", "11:40 AM", "11:50 AM", "12:00 PM", "12:10 PM", "12:20 PM", "12:30 PM", "12:40 PM", "12:50 PM", "01:00 PM", "01:10 PM", "01:20 PM", "01:30 PM", "01:40 PM", "01:50 PM", "02:00 PM", "02:10 PM", "02:20 PM", "02:30 PM", "02:40 PM", "02:50 PM", "03:00 PM", "03:10 PM", "03:20 PM", "03:30 PM", "03:40 PM", "03:50 PM", "04:00 PM", "04:10 PM", "04:20 PM", "04:30 PM", "04:40 PM", "04:50 PM", "05:00 PM", "05:10 PM", "05:20 PM", "05:30 PM", "05:40 PM", "05:50 PM", "06:00 PM", "06:10 PM", "06:20 PM", "06:30 PM", "06:40 PM", "06:50 PM", "07:00 PM", "07:10 PM", "07:20 PM", "07:30 PM", "07:40 PM", "07:50 PM", "08:00 PM", "08:10 PM", "08:20 PM", "08:30 PM", "08:40 PM", "08:50 PM", "09:00 PM", "09:10 PM", "09:20 PM", "09:30 PM", "09:40 PM", "09:50 PM", "10:00 PM", "10:10 PM", "10:20 PM", "10:30 PM", "10:40 PM", "10:50 PM", "11:00 PM", "11:10 PM", "11:20 PM", "11:30 PM", "11:40 PM", "11:50 PM"]);

  const errors = ref([]);
  const output_data = ref([]);

  // Function to add a new break row
  const addBreakRow = (index) => {
    const maxBreaks = 2; // Maximum number of breaks allowed per day

    // Check if the current day has already reached the maximum number of breaks
    if (workingHoursInfo.value[index].break_times.length >= maxBreaks) {
      return $toast.info("You can only add two breaks per day");
    }

    const newBreakRow = {
      break_start: "12:00 AM",
      break_end: "11:45 PM",
    };

    // Insert the new break row at the end of the break_times array
    workingHoursInfo.value[index].break_times.push(newBreakRow);
  };

  // Function to delete a break row
  const deleteBreakRow = (index, breakIndex) => {
    // Check if the breakIndex is within valid bounds
    if (
      breakIndex >= 0 &&
      breakIndex < workingHoursInfo.value[index].break_times.length
    ) {
      // Remove the break row at the specified index
      workingHoursInfo.value[index].break_times.splice(breakIndex, 1);
    }
  };

  const getTimeValue = (time) => moment(time, "HH:mm").valueOf();

  const calculateDuration = (start_time, end_time, break_times) => {
    const start = moment(start_time, "hh:mm a");
    const end = moment(end_time, "hh:mm a");
    let duration = moment.duration(end.diff(start)).asMinutes();
    break_times.forEach((e) => {
      const breakStart = moment(e.break_start, "hh:mm a");
      const breakEnd = moment(e.break_end, "hh:mm a");
      duration =
        duration - moment.duration(breakEnd.diff(breakStart)).asMinutes();
    });
    return duration;
  };

  const validateWorkingHours = (entryData = workingHoursInfo.value) => {
    errors.value = []; // Clear the errors array
    output_data.value = []; // Clear the output_data

    for (const entry of entryData) {
      const output_entry = {
        open: entry.open,
        day: entry.day,
        day_no: entry.day_no,
        start_time: convertTo24HourFormat(entry.start_time),
        end_time: convertTo24HourFormat(entry.end_time),
        duration:
          calculateDuration(
            entry.start_time,
            entry.end_time,
            entry.break_times
          ) || "00:00",
        break1_start: "00:00:00",
        break1_end: "00:00:00",
        break2_start: "00:00:00",
        break2_end: "00:00:00",
      };

      if (entry.break_times.length) {
        for (let i = 1; i <= 2 && i <= entry.break_times.length; i++) {
          const break_time = entry.break_times[i - 1];
          output_entry[`break${i}_start`] = break_time?.break_start
            ? convertTo24HourFormat(break_time.break_start)
            : "00:00:00";
          output_entry[`break${i}_end`] = break_time?.break_end
            ? convertTo24HourFormat(break_time?.break_end)
            : "00:00:00";
        }
      }
      output_data.value.push(output_entry);
    }

    for (const [index, output_entry] of output_data.value.entries()) {
      const {
        start_time,
        end_time,
        break1_start,
        break1_end,
        break2_start,
        break2_end,
        day,
        day_no,
      } = output_entry;

      if (
        start_time &&
        end_time &&
        getTimeValue(start_time) >= getTimeValue(end_time)
      ) {
        errors.value[day] = {
          message: "Start time must be before end time",
          id: 1,
        };
      } else if (
        start_time &&
        break1_start !== "00:00:00" &&
        getTimeValue(break1_start) <= getTimeValue(start_time)
      ) {
        errors.value[day] = {
          message: `Break start time must be after shift start time`,
          id: 2,
        };
      } else if (
        end_time &&
        break1_end !== "00:00:00" &&
        getTimeValue(break1_end) >= getTimeValue(end_time)
      ) {
        errors.value[day] = {
          message: `Break end time must be before shift end time`,
          id: 3,
        };
      } else if (
        break1_start !== "00:00:00" &&
        break1_end !== "00:00:00" &&
        getTimeValue(break1_start) >= getTimeValue(break1_end)
      ) {
        errors.value[day] = {
          message: `Break start time must be before break end time`,
          id: 4,
        };
      } else if (
        start_time &&
        break2_start !== "00:00:00" &&
        getTimeValue(break2_start) <= getTimeValue(start_time)
      ) {
        errors.value[day] = {
          message: `Break start time must be after shift start time`,
          id: 5,
        };
      } else if (
        end_time &&
        break2_end !== "00:00:00" &&
        getTimeValue(break2_end) >= getTimeValue(end_time)
      ) {
        errors.value[day] = {
          message: `Break end time must be before shift end time`,
          id: 6,
        };
      } else if (
        break2_start !== "00:00:00" &&
        break2_end !== "00:00:00" &&
        getTimeValue(break2_start) >= getTimeValue(break2_end)
      ) {
        errors.value[day] = {
          message: `Break start time must be before break end time`,
          id: 7,
        };
      }
    }
  };

  return {
    addBreakRow,
    deleteBreakRow,
    timesItems,
    errors,
    output_data,
    validateWorkingHours,
    workingHoursInfo,
    calculateDuration
  };
});
