import { defineStore } from "pinia";

export const useAppintmentStore = defineStore("appointmentStore", () => {

  const apptDetails = ref(null);
  const action = ref('');

  return { apptDetails, action };
});
