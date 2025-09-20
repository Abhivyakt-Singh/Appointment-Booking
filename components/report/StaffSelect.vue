<template>
  <v-select label="Staff" :items="staffOptions" variant="outlined" class="mb-4" multiple
    v-model="internalSelectedStaff">
    <!-- Select All functionality -->
    <template v-slot:prepend-item>
      <v-list-item title="Select All" @click="toggleSelectAll">
        <template v-slot:prepend>
          <v-checkbox v-model="selectAllChecked" class="custom-check" />
        </template>
      </v-list-item>
      <v-divider class="mt-2" />
    </template>

    <!-- Custom item template -->
    <template v-slot:item="{ item }">
      <v-list-item :title="item.title" class="custom-list-item" @click="toggleIndividual(item.title)">
        <template v-slot:prepend>
          <v-checkbox v-model="internalSelectedStaff" :value="item.title" class="custom-check" />
        </template>
      </v-list-item>
    </template>

    <!-- Custom selection display -->
    <template v-slot:selection="{ item, index }">
      <v-chip v-if="index < 2">
        <span>{{ item.title }}</span>
      </v-chip>
      <span v-if="index === 2" class="text-grey text-caption align-self-center">
        (+{{ internalSelectedStaff.length - 2 }} others)
      </span>
    </template>
  </v-select>
</template>

<script setup>
const props = defineProps({
  staffOptions: { type: Array, required: true },
  modelValue: { type: Array, required: true },
  locationNames: { type: Array, required: true },
});

const emits = defineEmits(['update:modelValue', 'staffSelected']);

const { modelValue, staffOptions, locationNames } = toRefs(props);
const internalSelectedStaff = ref([...modelValue.value]); // Initialize internalSelectedStaff with modelValue
const selectAllChecked = ref(false);
let previousLocationNamesLength = locationNames.value.length;

const toggleSelectAll = () => {
  if (selectAllChecked.value) {
    internalSelectedStaff.value = [];
  } else {
    internalSelectedStaff.value = [...staffOptions.value];
  }
  selectAllChecked.value = !selectAllChecked.value;
};

const toggleIndividual = (title) => {
  const isSelected = internalSelectedStaff.value.includes(title);

  internalSelectedStaff.value = isSelected
    ? internalSelectedStaff.value.filter(item => item !== title)
    : [...internalSelectedStaff.value, title];
};

watch(internalSelectedStaff, (newValue) => {
  emits('update:modelValue', newValue);
  emits('staffSelected', newValue);
  selectAllChecked.value = newValue.length === staffOptions.value.length;
});

watch(locationNames, (newValue) => {
  if (newValue.length < previousLocationNamesLength) {
    internalSelectedStaff.value = [];
  }
  previousLocationNamesLength = newValue.length;
});
</script>

<style scoped>
:deep(.v-list-item-title) {
  font-size: 1.3rem;
  text-transform: capitalize;
}

:deep(.custom-check) {
  font-size: 14px !important;
}

:deep(.v-select__selection) {
  text-transform: capitalize;
}
</style>