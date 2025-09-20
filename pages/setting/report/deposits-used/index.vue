<template>
  <ReportGenerator title="Deposits Used"
    description="Shows used deposit payments, based on their associated sale date, when the sale is closed."
    :showLocation="true" :showTimePeriod="true" />
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';

useHead({ title: "Settings/Report" });
</script>