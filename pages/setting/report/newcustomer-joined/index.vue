<template>
  <ReportGenerator title="New Customer Joined" description="Overview of new customer in the chosen timeframe."
    :showLocation="true" :showTimePeriod="true" />
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';

useHead({ title: "Settings/Report" });
</script>