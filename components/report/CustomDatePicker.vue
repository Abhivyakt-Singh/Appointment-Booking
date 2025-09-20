<template>
  <div class="custom-time-period">
    <div class="custom-date">
      Start date
      <div class="date-box" @click="toggleStartCalendar">{{ moment(customTimePeriodStart).format('ddd, MMM D, YYYY') }}
      </div>
      <VCalendar v-if="showStartCalendar" @dayclick="selectStartDate" mode="date"
        style="position: absolute; z-index: 1; min-width: 250px; width: 180% !important; left: 0; top: calc(100% + 1rem);"
        :is-dark="false" :attributes="attributes" />
    </div>
    <div class="custom-date">
      End date
      <div class="date-box" @click="toggleEndCalendar">{{ moment(customTimePeriodEnd).format('ddd, MMM D, YYYY') }}
      </div>
      <VCalendar v-if="showEndCalendar" @dayclick="selectEndDate" mode="date"
        style="position: absolute; z-index: 1; min-width: 250px; width: 180% !important; left: 0; top: calc(100% + 1rem);"
        :is-dark="false" :attributes="attributes" />
    </div>
  </div>
</template>

<script setup>
import moment from 'moment';

const props = defineProps({
  startValue: String,
  endValue: String,
});

const emits = defineEmits(['update:startValue', 'update:endValue']);

const customTimePeriodStart = ref(props.startValue || moment().subtract(1, 'week').startOf('day').format('ddd, MMM D, YYYY'));
const customTimePeriodEnd = ref(props.endValue || moment().format('ddd, MMM D, YYYY'));

const showStartCalendar = ref(false);
const showEndCalendar = ref(false);

const toggleStartCalendar = () => {
  showStartCalendar.value = !showStartCalendar.value;
  showEndCalendar.value = false;
};

const toggleEndCalendar = () => {
  showEndCalendar.value = !showEndCalendar.value;
  showStartCalendar.value = false;
};

const selectStartDate = (date) => {
  const newStartDate = moment(date.date).format('ddd, MMM D, YYYY');
  customTimePeriodStart.value = newStartDate;
  emits('update:startValue', newStartDate);

  if (moment(newStartDate).isSameOrAfter(customTimePeriodEnd.value)) {
    const newEndDate = moment(newStartDate).add(1, 'day').format('ddd, MMM D, YYYY');
    customTimePeriodEnd.value = newEndDate;
    emits('update:endValue', newEndDate);
  }
  showStartCalendar.value = false;
};

const selectEndDate = (date) => {
  customTimePeriodEnd.value = moment(date.date).format('ddd, MMM D, YYYY');
  emits('update:endValue', customTimePeriodEnd.value);
  showEndCalendar.value = false;
};
</script>

<style scoped>
.custom-time-period {
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
}

.custom-time-period .custom-date {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  color: #787992;
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: 0.07rem;
  position: relative;
}

.custom-date .date-box {
  color: #191e49;
  font-size: 1.5rem;
  font-weight: 400;
  cursor: pointer;
}

.custom-date .date-box:hover {
  text-decoration: underline;
}
</style>