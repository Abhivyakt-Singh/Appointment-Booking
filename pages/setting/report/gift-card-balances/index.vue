<template>
  <div class="card-title-text title none">Gift Card Balances</div>
  <p class="font-color mt-4 font-medium">Shows outstanding gift card balances.</p>
  <div class="payroll-edit w-50 mt-8" style="position: relative;">
    <p class="mb-3">Show balance at end of day</p>
    <v-text-field label="Select Date" readonly v-model="selectedDate" variant="outlined" class="mb-4"
      @click="showCalendar = !showCalendar" />
    <v-btn color="#002478" class="solid-btn mt-4" style="color: #fff;">Generate</v-btn>
    <VCalendar v-if="showCalendar" @dayclick="handleDateClick" v-model="selectedDate" mode="date" style="position: absolute; z-index: 1111;
     width: 100% !important; left: 0; top: calc(100% - 68px)" :is-dark="false" :attributes="attributes" />
  </div>
</template>

<script setup>
import moment from "moment";

useHead({ title: "Settings/Report" });

const showCalendar = ref(false);
const selectedDate = ref(null);

const handleDateClick = (date) => {
  selectedDate.value = moment(date.ariaLabel, "dddd, MMMM D, YYYY").format("DD/MM/YYYY");
  showCalendar.value = false;
};
</script>

<style scoped src="../../../client/client.css" />
<style scoped src="../report.css" />