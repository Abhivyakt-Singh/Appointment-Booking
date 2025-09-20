<template>
  <ReportGenerator title="Returning Customer" description="Overview of returning customer in the chosen timeframe"
    :showLocation="true" :showTimePeriod="true" />
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';

useHead({ title: "Settings/Report" });
</script>