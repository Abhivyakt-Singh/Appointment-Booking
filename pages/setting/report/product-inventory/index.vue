<template>
  <ReportGenerator title="Product Inventory" description="Shows the stock of products at the end of the selected day."
    :showLocation="true" :showGroupBy="true" />
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';

useHead({ title: "Settings/Report" });
</script>