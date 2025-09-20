import { defineStore } from "pinia";

export const useToasterStore = defineStore("toasterStore", () => {
  const defaultTimeout = 3500;

  const createToast = (text, status = "success" | "warning" | "error") => ({
    text,
    status,
    id: Math.random() * 1000,
  });

  const toasts = ref([]);

  const updateState = (payload, status) => {
    // Get text and timeout from payload
    const { text, timeout } = payload;
    // We create the toast with function above
    const toast = createToast(text, status);

    // We push toasts to the state
    toasts.value.push(toast);

    // We create a delay to delete toast after its provided timeout is over
    setTimeout(() => {
      toasts.value = toasts.value.filter((t) => t.id !== toast.id);
    }, timeout ?? defaultTimeout);
  };

  const success = (payload) => {
    updateState(payload, "success");
  };

  const warning = (payload) => {
    updateState(payload, "warning");
  };

  const error = (payload) => {
    updateState(payload, "error");
  };
  return { success, warning, error, toasts };
});
