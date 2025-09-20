import { defineStore } from "pinia";

export const usePushClientStore = defineStore("push-client", () => {
  const isOpen = ref(false);
  const open = () => (isOpen.value = true);
  const close = () => (isOpen.value = false);
  const data = ref([]);
  const filteredClientData = ref([]);
  const clientData = ref();
  return {
    isOpen,
    open,
    close,
    data,
    filteredClientData,
    clientData
  };
});
