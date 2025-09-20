import { defineStore } from "pinia";

export const useEditClientPrevious = defineStore("editClientPreviousPage", () => {
  const url = ref(null);
  const clientId = ref(null);
  return {
    url,
    clientId,
  };
});
