<template>
  <ReportGenerator title="Outstanding Packages" description="Shows the list of outstanding package credits as of today."
    :showLocation="true" :showTimePeriod="true" />
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';

useHead({ title: "Settings/Report" });
</script>