<template>
  <v-dialog v-model="dialog" width="50rem">
    <template v-slot:activator="{ props }">
      <div v-bind="props" class="cal-location-container">
        <div class="cal-location-container pointer" v-if="filteredLocations.length > 1">
          <v-icon icon="mdi-map-marker" size="28" color="#002478"></v-icon>
          <span class="location-text capitalize-first">
            {{ getCurrentLocationName }}
          </span>
        </div>
      </div>
    </template>
    <v-card>
      <div class="location-list-title">
        <span class="location-title"> Select Location </span>
      </div>
      <v-divider />
      <v-card-text style="padding: 1.5rem">
        <v-radio-group v-model.number="selectedLocationId">
          <div v-for="(item, index) in filteredLocations" v-ripple class="location-list"
            :class="item?.id == selectedLocationId && 'selected-border'" :key="item.id"
            @click="selectedLocationHandler(item.id, index)">
            <div class="rcc">
              <v-icon icon="mdi-map-marker" size="28" color="#002478" />
              <div class="location_container___">
                <span class="staff-location-item-name bold___lc capitalize-first">{{
                  item?.name
                  }}</span>
                <div>
                  <p class="staff-location-add_ capitalize-first">{{ item?.address_line_1 }}</p>
                  <p class="staff-location-add_ capitalize-first">{{ item?.address_line_2 }}</p>
                </div>
              </div>
            </div>
            <v-radio style="flex: 0" :value="item.id" />
          </div>
        </v-radio-group>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { useLocationStore } from "@/store/location";
const filteredLocations = computed(() => locationStore.filteredLocations);
const dialog = ref(false);
const locationStore = useLocationStore();
const selectedLocationId = computed(() => locationStore.locationId);

// New computed property to get the current location name based on selectedLocationId
const getCurrentLocationName = computed(() => {
  const currentLocation = filteredLocations.value.find(
    location => location.id === selectedLocationId.value
  );
  return currentLocation?.name || '';
});

const emit = defineEmits(["getSelectedLoctionEmit"]);
const props = defineProps(["textStyle"]);

const selectedLocationHandler = (id, index) => {
  locationStore.setLocationId(id);
  emit("getSelectedLoctionEmit", id);
  dialog.value = !dialog;
};
</script>

<style scoped>
.location-list {
  cursor: pointer;
  padding: 1rem 1.4rem;
  margin: 0.6rem 0;
  border: 0.1rem solid #adb5bd;
  border-radius: 0.5rem;
  column-gap: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f1f3f5;
  transition: all 350ms ease
}

.bold___lc {
  font-weight: 800;
}

.location_container___ {
  display: flex;
  flex-direction: column;
  row-gap: 0.2rem;
  flex: 1;
  width: 100%;
}

.location-title {
  color: #002478 !important;
  font-weight: 500 !important;
  font-size: 1.875rem !important;
}

.rcc {
  display: flex;
  align-items: center;
  column-gap: 1rem;
  flex: 1;
}

.selected-border {
  border-color: #002478;
}

.location-list:hover {
  border-color: #002478;
}

.location-list span {
  color: #002478;
  font-size: 1.4rem;
}

.location-list-title {
  padding: 1.5rem 2.5rem;
}

.pointer {
  cursor: pointer;
}

.location-list-title span {
  font-size: 1.4rem;
  color: #002478;
}

.staff-location-add_ {
  color: #566a7f !important;
  font-size: 1.2rem;
}

.staff-location-item-name {
  color: #566a7f !important;
}

.location-text {
  font-size: 1.4rem;
  color: #002478;
}

@media (max-width: 950px) {
  .location-text {
    font-size: 1rem;
    color: #566a7f;
  }
}
</style>