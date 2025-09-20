import { defineStore } from "pinia";

export const useStaffStore = defineStore("staff", () => {
  const isOpen = ref(false);
  const open = () => (isOpen.value = true);
  const close = () => (isOpen.value = false);
  const data = ref([]);
  const filteredStaffData = ref([]);
  const staffData = ref();
  const quickSaleStaffData = ref([]);
  const previousStaff = ref({
    value: null,
  });
  return {
    isOpen,
    open,
    close,
    data,
    filteredStaffData,
    staffData,
    quickSaleStaffData,
    previousStaff,
  };
});
