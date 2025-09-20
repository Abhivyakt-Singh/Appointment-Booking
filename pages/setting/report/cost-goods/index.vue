<template>
  <ReportGenerator title="Cost of Goods Sold" description="Shows costs and profits of products." :showLocation="true"
    :showTimePeriod="true" :showGroupBy="true" />
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';

useHead({ title: "Settings/Report" });
</script>