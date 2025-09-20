<template>
  <ReportGenerator title="Cash Drawer Activity"
    description="Shows all cash payments, cash drawer pay-ins and pay-outs as well as manual adjustments to the cash drawer."
    :showLocation="true" :showTimePeriod="true" />
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';

useHead({ title: "Settings/Report" });
</script>