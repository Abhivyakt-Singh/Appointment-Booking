import { defineStore } from "pinia";

export const useTipsList = defineStore("tipsList", () => {
  const TipsList = ref([]);

  const addTipInList = (tip) => {
    TipsList.value.push(tip);
  }

  const removeTip = (staffId) => {
    TipsList.value = TipsList.value.filter(tip => tip.staff.id !== staffId)
  };

  const emptyTipsList = () => TipsList.value = [];

  return {
    TipsList,
    addTipInList,
    removeTip,
    emptyTipsList,
  };
});
