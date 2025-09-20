<template>
  <v-select ref="timePeriodSelect" label="Time Period" :items="timePeriodOptions" variant="outlined" class="mb-4"
    v-model="selectedTimePeriod" @change="handleTimePeriodChange">
    <!-- Custom item template -->
    <template v-slot:item="{ item }">
      <v-list-item :title="item.title" class="custom-list-item" @click="handleItemClick(item.value)" />
    </template>
  </v-select>
</template>

<script setup>
import moment from 'moment';

const props = defineProps({
  timePeriodOptions: Array,
  modelValue: String,
});

const emits = defineEmits(['update:modelValue', 'timePeriodChanged']);

const selectedTimePeriod = computed({
  get: () => props.modelValue,
  set: value => emits('update:modelValue', value),
});

const timePeriodDates = ref({ start: null, end: null });
const timePeriodSelect = ref(null);

const initializeDefaultTimePeriod = () => {
  const today = moment().format('YYYY-MM-DD');
  emits('update:modelValue', `Today, (${moment(today).format('MMM DD')})`);
  timePeriodDates.value = { start: today, end: today };
};

const handleItemClick = (value) => {
  selectedTimePeriod.value = value;
  closeSelect();
};

const handleTimePeriodChange = (value) => {
  selectedTimePeriod.value = value;
};

const closeSelect = () => {
  if (timePeriodSelect.value) {
    timePeriodSelect.value.blur();
  }
};

watch(selectedTimePeriod, newVal => {
  let startDate, endDate;

  if (newVal.includes('Today')) {
    startDate = moment().format('YYYY-MM-DD');
    endDate = moment().format('YYYY-MM-DD');
  } else if (newVal.includes('Yesterday')) {
    startDate = moment().subtract(1, 'day').format('YYYY-MM-DD');
    endDate = moment().subtract(1, 'day').format('YYYY-MM-DD');
  } else if (newVal.includes('This Week')) {
    startDate = moment().startOf('isoWeek').format('YYYY-MM-DD');
    endDate = moment().endOf('isoWeek').format('YYYY-MM-DD');
  } else if (newVal.includes('Last Week')) {
    startDate = moment().subtract(1, 'week').startOf('isoWeek').format('YYYY-MM-DD');
    endDate = moment().subtract(1, 'week').endOf('isoWeek').format('YYYY-MM-DD');
  } else if (newVal.includes('Last Two Weeks')) {
    startDate = moment().subtract(2, 'weeks').startOf('isoWeek').format('YYYY-MM-DD');
    endDate = moment().subtract(1, 'week').endOf('isoWeek').format('YYYY-MM-DD');
  } else if (newVal.includes('Custom Time Period')) {
    const lastWeekStart = moment().subtract(1, 'week').startOf('week');
    const lastWeekEnd = moment().subtract(1, 'week').endOf('week');
    startDate = lastWeekStart.format('YYYY-MM-DD');
    endDate = lastWeekEnd.format('YYYY-MM-DD');
  } else {
    // Handle full months
    const monthYear = newVal;
    startDate = moment(monthYear, 'MMMM YYYY').startOf('month').format('YYYY-MM-DD');
    endDate = moment(monthYear, 'MMMM YYYY').endOf('month').format('YYYY-MM-DD');
  }

  timePeriodDates.value = { start: startDate, end: endDate };

  if (newVal !== 'Custom Time Period') {
    emits('timePeriodChanged', { start: startDate, end: endDate });
  }
});

onBeforeMount(() => {
  if (!props.modelValue) {
    initializeDefaultTimePeriod();
  }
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
</style>