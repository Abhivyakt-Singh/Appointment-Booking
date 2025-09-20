<template>
  <ReportGenerator title="Revenue By Customer" description="Overview of new, returning and walk-in customer revenue."
    :showLocation="true" :showTimePeriod="true" :showGroupBy="true" :groupOption="['day', 'week', 'month']"
    :showSortBy="true" :sortOption="['All Customers', 'Customers with 1 sale', 'Customers with multiple sales']"
    endpoint="revenue_customer" @reportGenerated="handleReportGenerated"
    :headers="['Name', 'Gender', 'Age', 'Phone', 'Email', 'Sale', 'Revenue']"
    :fields="['name', 'gender', 'age', 'phone', 'email', 'sale', 'revenue']" :getPDF="getPDF" />

  <div v-if="generatedReport" class="overview-generate">
    <div class="table-header">
      <div class="italic-text">Name:</div>
      Overview
    </div>

    <div v-if="generatedReport.location" class="table-header">
      <div class="italic-text">Location{{ generatedReport.location.length > 1 ? '(s)' : '' }}:</div>
      {{ generatedReport.location }}
    </div>

    <div v-if="generatedReport.timePeriod" class="table-header">
      <div class="italic-text">Period:</div>
      {{ generatedReport.timePeriod }}
    </div>

    <CustomerReport v-if="generatedReport?.overview" v-for="([key, value]) in Object.entries(generatedReport.overview)"
      :key="key" :date="key" :customers="value" :dynamicHeaders="dynamicHeaders" />
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';
import CustomerReport from '../../../../components/report/CustomerReport.vue'
import 'jspdf-autotable';

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);

// Headers for revenue by customer table, for both PDF and preview on site.
const dynamicHeaders = ref([
  { key: "name", title: "Name", align: "left", sortable: true },
  { key: "gender", title: "Gender", align: "left", sortable: false },
  { key: "age", title: "Age", align: "left", sortable: true },
  { key: "phone", title: "Phone", align: "left", sortable: false },
  { key: "email", title: "Email", align: "left", sortable: false },
  { key: "sale", title: "Sale", align: "left", sortable: true },
  { key: "revenue", title: "Revenue", align: "left", sortable: true },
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
  Object.entries(reportData.overview).forEach(([date, customerData]) => {
    let startY = 10;

    // Add new page.
    doc.addPage();

    doc.text(`Date: ${date}`, 10, startY);

    doc.autoTable({
      head: [dynamicHeaders.value.map(header => header.title)],
      body: customerData.map(customer => fields.map(field => customer[field])),
      startY: 40,
      theme: 'striped',
      styles: {
        cellPadding: 0.5,
        fontSize: 10,
      },
      margin: { top: 20 }
    });
  });

  return true;
}
</script>

<style scoped>
.generated-report {
  display: flex;
  flex-direction: column;
}

.overview-generate {
  margin-top: 4rem;
  padding-top: 4rem;
  border-top: 2px solid #f1f3f2;
}

.table-header {
  font-size: 1.3rem;
  display: flex;
  gap: 10px;
  text-transform: capitalize;
}

.italic-text {
  font-style: italic;
  min-width: 7rem;
  text-transform: none;
}
</style>