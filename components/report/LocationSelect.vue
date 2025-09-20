<template>
  <v-select label="Location" :items="locationNames" variant="outlined" class="mb-4" style="text-transform: capitalize;"
    v-model="internalSelectedLocations" multiple>
    <template v-slot:prepend-item>
      <v-list-item title="Select All" @click="toggle" class="custom-list-item">
        <template v-slot:prepend>
          <v-checkbox v-model="selectAllChecked" />
        </template>
      </v-list-item>
      <v-divider class="mt-2" />
    </template>

    <template v-slot:append-item>
      <v-divider class="mb-2" />
    </template>
    <template v-slot:selection="{ item, index }" v-if="customLocationDisplay.length !== 0">
      <span v-if="index === 0">{{ customLocationDisplay }}</span>
    </template>
    <template v-if="customLocationDisplay.length === 0">
      <span>{{ internalSelectedLocations }}</span>
    </template>
  </v-select>
</template>

<script setup>
const props = defineProps({
  locationNames: Array,
  modelValue: Array,
});

const emits = defineEmits(['update:modelValue', 'locationSelected']);

const { modelValue, locationNames } = toRefs(props);
const internalSelectedLocations = ref([...modelValue.value]); // Initialize internalSelectedLocations with modelValue.
const selectAllChecked = ref(false);

// Function to set all locations as default
const setDefaultLocations = () => {
  if (locationNames.value.length > 0) {
    internalSelectedLocations.value = [...locationNames.value];
    selectAllChecked.value = true;
  }
};

const toggle = () => {
  if (selectAllChecked.value) {
    internalSelectedLocations.value = [];
  } else {
    internalSelectedLocations.value = [...locationNames.value];
  }
  selectAllChecked.value = !selectAllChecked.value;
};

const customLocationDisplay = computed(() => {
  if (internalSelectedLocations.value.length === 0) {
    return '';
  } else if (internalSelectedLocations.value.length <= 2) {
    return internalSelectedLocations.value.join(', ');
  } else {
    const [first, second, ...others] = internalSelectedLocations.value;
    return `${first}, ${second}, & ${others.length} other${others.length > 1 ? 's' : ''}`;
  }
});

watch(internalSelectedLocations, (newValue) => {
  emits('update:modelValue', newValue);
  // Emit an event with the selected locations
  emits('locationSelected', newValue);
  selectAllChecked.value = newValue.length === locationNames.value.length;
});

watch(locationNames, () => {
  // Update internalSelectedLocations when locationNames change
  setDefaultLocations();
});

onBeforeMount(() => {
  setDefaultLocations();
});
</script>

<style scoped>
.custom-list-item {
  cursor: pointer;
}
</style>