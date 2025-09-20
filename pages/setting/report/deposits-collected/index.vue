<template>
  <ReportGenerator title="Deposits Collected"
    description="Shows deposit payments collected in online booking or Express Booking™." :showLocation="true"
    :showTimePeriod="true" />
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';

useHead({ title: "Settings/Report" });
</script>