import { defineStore } from "pinia";

// Calendar store definition
export const useCalendar = defineStore("calendar", () => {
  const viewType = ref("Day"); // Calendar view modes: Day, ThreeDay, Week, List
  const mobileLocation = ref(1);
  const mobileSelectedStaff = ref(0);
  const showNotification = ref(false);

  return {
    viewType,
    mobileSelectedStaff,
    mobileLocation,
    showNotification,
  };
});
