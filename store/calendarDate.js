import { defineStore } from "pinia";

export const useCalendarDateStore = defineStore("calendarDate", () => {

  const currentDate = new Date();

  // State for dates: Selected Date, Starting Date, End Date; to fetch and display appointments.
  const calendarDate = ref([currentDate, currentDate, currentDate]);

  // State for range of dates for VDatePicker for list view.
  const rangeDate = ref({
    start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 1),
    end: currentDate,
  });

  // Attributes for VCalendar for day, week, and three day views.
  const attributes = ref([
    {
      key: 'selected-date',
      highlight: {
        color: 'rgb(0, 36, 120)',
        fillMode: 'solid',
      },
      dates: new Date(),
    },
    {
      key: 'today',
      highlight: {
        color: 'rgb(0, 36, 120)',
        fillMode: 'outline',
        contentClass: 'italic',
      },
      dates: new Date(),
    },
  ]);

  // Function to update start date of rangeDate.
  const updateListRangeStart = (date) => {
    rangeDate.value.start = date;
  };

  // Function to update end date of rangeDate.
  const updateListRangeEnd = (date) => {
    rangeDate.value.end = date;
  }

  // Function to update calendar's selected date.
  const updateSelectedDate = (date) => {
    calendarDate.value[0] = date;
  };

  // Function to update start date of calendar along with rangeDate and attributes' selected date.
  const updateStartDate = (date) => {
    calendarDate.value[1] = date;
    attributes.value[0].dates = date;
    rangeDate.value.start = new Date(date.getFullYear(), date.getMonth(), 1);
    rangeDate.value.end = date;
  };

  // Function to update end date of calendar date.
  const updateEndDate = (date) => {
    calendarDate.value[2] = date;
  };

  // Function to update all dates of calendarDate.
  const updateCalendarDate = (dateArr) => {
    calendarDate.value = dateArr;
  }
  
  return {
    calendarDate,
    attributes,
    updateSelectedDate,
    updateStartDate,
    updateEndDate,
    updateCalendarDate,
    rangeDate,
    updateListRangeStart,
    updateListRangeEnd,
  };
});
