<template>
  <ReportGenerator title="Membership Cancellation" description="Shows the details of membership services used."
    :showTimePeriod="true" />
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';

useHead({ title: "Settings/Report" });
</script>