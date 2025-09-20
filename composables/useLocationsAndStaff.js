import { useLocationStore } from "@/store/location";

export function useLocationsAndStaff() {
  // const { getLocations } = useLocation();
  const { getStaffListByLocation } = useStaff();
  const locationStore = useLocationStore();

  const locations = computed(() => locationStore.locations);
  const staffOptions = ref([]);

  // async function fetchLocations() {
  //   try {
  //     const { data } = await getLocations();
  //     locations.value = data;
  //   } catch (error) {
  //     console.error("Error fetching locations:", error);
  //   }
  // }

  async function fetchStaffByLocations(locationIds) {
    try {
      const allStaff = [];
      for (const locationId of locationIds) {
        const { data } = await getStaffListByLocation({ location_id: locationId });
        allStaff.push(...data.map(staff => staff.name));
      }
      staffOptions.value = Array.from(new Set(allStaff));
    } catch (error) {
      console.error("Error fetching staff:", error);
    }
  }
  async function matchStaffNamesWithIds(selectedStaffNames, locationIds) {
    try {
      const matchedStaffIds = [];
      for (const locationId of locationIds) {
        const { data } = await getStaffListByLocation({ location_id: locationId });
        const matchedStaff = data.filter(staff => selectedStaffNames.includes(staff.name));
        matchedStaff.forEach(staff => {
          matchedStaffIds.push(staff.id);
        });
      }
      return matchedStaffIds;
    } catch (error) {
      console.error("Error matching staff names with IDs:", error);
      return [];
    }
  }

  return { locations, staffOptions, fetchStaffByLocations, matchStaffNamesWithIds };
}