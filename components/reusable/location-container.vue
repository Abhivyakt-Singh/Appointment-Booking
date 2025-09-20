<template>
  <div v-if="multiple && locations.length > 1">
    <div v-for="loc in locations" :key="loc.id" class="location-container" @click="selectedLocationHandler(loc.id)"
      :class="Object.values(selectedLocation)?.includes(loc?.id) && 'active_location'
        ">
      <div class="location-main">
        <v-icon icon="mdi-map-marker" class="location-icon" size="28" color="#002478" />
        <div>
          <h4 class="capitalize-first">{{ loc.name }}</h4>
          <p class="capitalize-first">{{ loc.address_line_1 + ", " + loc.address_line_2 }}</p>
        </div>
      </div>
      <RadioCheck :isChecked="Object.values(selectedLocation)?.includes(loc?.id)" />
    </div>
  </div>
  <v-radio-group v-else v-model.number="locationSelected">
    <div v-ripple class="location-container" v-for="(loc, index) in locations" :key="index"
      @click="locationIdHandler(loc.id)" :class="locationSelected === loc?.id && 'active_location'">
      <div class="location-main">
        <v-icon icon="mdi-map-marker" size="28" color="#002478"></v-icon>
        <div>
          <h4 class="capitalize-first">{{ loc.name }}</h4>
          <p class="capitalize-first">{{ loc.address_line_1 + ", " + loc.address_line_2 }}</p>
        </div>
      </div>
      <v-radio color="#002478" :value.number="loc.id"></v-radio>
    </div>
  </v-radio-group>
</template>

<script setup>
import { useLocationStore } from "@/store/location"
import RadioCheck from '@/components/reusable/radio';

const emit = defineEmits(['onLocationId', 'showLocation']);

const props = defineProps({
  multiple: { type: Boolean },
  locId: {type: Number, required: false},
  selectedLocationIds: {type: Array, required: false}
});

// const { getLocations } = useLocation();
// const locations = ref([]);
const locationStore = useLocationStore();
const locations = computed(() => locationStore.filteredLocations);
const selectedLocation = ref([]);
const locationSelected = ref(props.locId || 1);

const selectedLocationHandler = (id) => {
  const isLocationSelected = selectedLocation.value.includes(id);
  if (isLocationSelected) {
    selectedLocation.value = selectedLocation.value.filter((item) => item !== id);
  } else {
    selectedLocation.value.push(id);
  }
  emit("onLocationId", selectedLocation.value, isLocationSelected);
};

const locationIdHandler = (id) => {
  locationSelected.value = id;
  emit("onLocationId", id);
};

watch(() => locations.value, (newLocations) => {
  if (newLocations.length === 1) {
    emit("showLocation", false);
    emit("onLocationId", newLocations[0].id);
  }
  if (props.multiple) {
    selectedLocation.value = props.selectedLocationIds || newLocations.map(item => item.id);
    emit("onLocationId", selectedLocation.value);
  }
}, { immediate: true });

// onBeforeMount(async () => {
//   const { data } = await getLocations();
//   locations.value = data.filter((loc) => loc.status > 0);
//   if (locations.value.length === 1) {
//     emit("showLocation", false);
//     emit("onLocationId", data.map((item) => item.id)[0]);
//   }
//   if (props.multiple) {
//     selectedLocation.value =
//       props.selectedLocationIds || data.map((item) => item.id);
//     emit("onLocationId", selectedLocation.value);
//   }
// });
</script>

<style scoped>
.location-container {
  margin-top: 1.2rem;
  border: 0.1rem solid #ced4da;
  display: flex;
  justify-content: space-between;
  padding: 0.6rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
  align-items: center;
}

.active_location {
  border: 0.1rem solid #002478;
}

.location-main {
  display: flex;
  align-items: center;
  column-gap: 1.75rem !important;
}

.location-main h4 {
  font-size: 1.375rem !important;
  color: #566a7f;
}

.location-icon {
  font-size: 3.188rem !important;
}

.location-container p {
  font-size: 1.125rem !important;
  color: #566a7f;
}

.v-selection-control {
  flex: 0;
}

.v-selection-control {
  min-height: 0 !important;
}


@media (max-width: 920px) {
  .location-main {
    column-gap: 1rem;
  }
}
</style>