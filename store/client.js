import { defineStore } from "pinia";

export const useClientStore = defineStore("client", () => {
  const data = ref();
  const quickSaleData = ref();
  const clientState = ref();
  const clientId = ref();
  return {
    data,
    quickSaleData,
    clientState,
    clientId,
  };
});
