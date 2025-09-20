import { defineStore } from "pinia";

export const useLocationStore = defineStore("locationStore", () => {
  const locationId = ref(1);
  const locations = ref([]);
  const filteredLocations = ref([]);
  const loading = ref(false);

  const fetchGlobalLocations = async () => {
    if (loading.value) return;
    const { getGlobalLocations } = useLocation();
    loading.value = true;
    try {
      const response = await getGlobalLocations();
      locations.value = response.data;
    } finally {
      loading.value = false;
    }
  };

  const setLocationId = (id) => {
    locationId.value = id;
  };

  watch(() => locations.value, (newLocations) => {
    filteredLocations.value = newLocations.filter((loc) => loc.status > 0);
  }, { immediate: true });

  // Call on store initialization
  onMounted(() => {
    if (locations.value.length === 0) {
      fetchGlobalLocations();
    }
  });

  return {
    locationId,
    locations,
    filteredLocations,
    loading,
    fetchGlobalLocations,
    setLocationId,
  };
});
