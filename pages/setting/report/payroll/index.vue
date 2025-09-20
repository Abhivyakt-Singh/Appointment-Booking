<template>
  <div class="card-title-text title none">Payroll</div>
  <p class="font-color mt-4 font-medium">Shows payroll information for staff members.</p>
  <div class="payroll-edit w-50 mt-8">
    <v-select label="Location" :items="['FM 529', 'FM 500', 'FM 777']" variant="outlined" class="mb-4"
      v-model="selectedLocation" />
    <v-select label="Time Period" :items="timePeriodOptions" variant="outlined" class="mb-4"
      v-model="selectedTimePeriod" />
    <StaffSelect :staffOptions="staffOptions" v-model="selectedStaff" />
    <div class="switch-container">
      <v-switch hide-details inset color="#071C4D" v-model="includeSales">
        <template v-slot:label>
          <p class="input__label">Include sales totals</p>
        </template>
      </v-switch>
      <v-switch hide-details inset color="#071C4D" v-model="detailedView">
        <template v-slot:label>
          <p class="input__label">Show detailed view</p>
        </template>
      </v-switch>
    </div>
    <v-btn color="#002478" class="solid-btn mt-4" style="color: #fff;" @click="handleSubmit">Generate</v-btn>
  </div>
</template>

<script setup>
import { useTimePeriodOptions } from '../../../../composables/useTimePeriod.js';
import StaffSelect from '../../../../components/report/StaffSelect';

useHead({ title: "Settings/Report" });

const staffOptions = ['Sumedh W', 'Mia Wilson', 'April Sullivan', 'Sonia Laurence'];
const selectedStaff = ref([]);
const { timePeriodOptions, selectedTimePeriod } = useTimePeriodOptions();
const selectedLocation = ref(null);
const includeSales = ref(false);
const detailedView = ref(false);

const handleSubmit = () => {
  console.log('Selected Location', selectedLocation.value)
  console.log('Selected Staff:', selectedStaff.value);
  console.log('Include Sales:', includeSales.value);
  console.log('Detailed View:', detailedView.value);
  console.log('Selected Time Period:', selectedTimePeriod.value);
}
</script>

<style scoped src="../../../client/client.css" />
<style scoped src="../report.css" />