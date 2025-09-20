<template>
  <ReportGenerator title="Product Sales" description="Shows the quantities and sales totals of products."
    @reportGenerated="handleReportGenerated" endpoint="product_sale" :showLocation="true" :showTimePeriod="true"
    :showGroupBy="true" :showSortBy="true" :showIncludes="true" :headers="['Service', 'Qty', 'Adjustment', 'Sale']"
    :fields="['service', 'qty', 'adjustment', 'sale']" :getPDF="getPDF" />

  <div v-if="generatedReport" class="generated-report">
    <ServiceSales :name="'Overview'" :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
      :serviceSales="generatedReport.overview" :dynamicHeaders="dynamicHeaders" />

    <ServiceSales v-for="([key, value], index) in Object.entries(generatedReport.sale_service)" :key="index" :date="key"
      :serviceSales="value" :dynamicHeaders="dynamicHeaders" />
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';
import ServiceSales from '../../../../components/report/ServiceSales.vue';
import moment from 'moment';
import 'jspdf-autotable';

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);

// Headers for service sales table, for both PDF and preview on site.
const dynamicHeaders = ref([
  { key: "service", title: "Service", align: "left", sortable: true },
  { key: "qty", title: "Qty", align: "left", sortable: true },
  { key: "adjustment", title: "Adjustment", align: "left", sortable: true },
  { key: "sale", title: "Sale", align: "left", sortable: true },
]);

// Handle report generation
const handleReportGenerated = (data, location, timePeriod) => {
  generatedReport.value = {
    ...data,
    location,
    timePeriod,
  };
};

// Function to get pdf body for this specific module.
const getPDF = (doc, fields, reportData) => {
  // Overview table.
  doc.autoTable({
    head: [dynamicHeaders.value.map(header => header.title)],
    body: Object.values(reportData?.overview).map(value => fields.map(field => value[field])),
    startY: 40,
    theme: 'striped',
    styles: {
      cellPadding: 0.5,
      fontSize: 10,
    },
    margin: { top: 20 }
  });

  // Day wise table.
  Object.entries(reportData?.sale_service).forEach(([date, objectOfServices]) => {
    let startY = 10;

    // Add new page for new date.
    doc.addPage();

    // Add formatted date at top of each page.
    const formattedDate = moment(date).format('D MMMM YYYY');
    doc.text(`Date: ${formattedDate}`, 10, startY);

    Object.values(objectOfServices).forEach(service => {
      doc.text('Service Sale', 10, startY + 50);
      doc.autoTable({
        head: [dynamicHeaders.value.map(header => header.title)],
        body: [fields.map(field => service[field])],
        startY: startY + 60,
        theme: 'striped',
        styles: {
          cellPadding: 0.5,
          fontSize: 10,
        },
        margin: { top: 20 }
      })
    });
  });

  return true;
};
</script>

<style scoped>
.generated-report {
  display: flex;
  flex-direction: column;
}
</style>