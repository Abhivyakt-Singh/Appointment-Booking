<template>
  <ReportGenerator title="Product Usage" description="Shows product usages." :showLocation="true" :showTimePeriod="true"
    :showGroupBy="true" :showFilterBrand="true" />
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';

useHead({ title: "Settings/Report" });
</script>