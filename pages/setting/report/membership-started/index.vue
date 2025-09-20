<template>
  <ReportGenerator title="Memberships Started" description="Memberships Started" :showTimePeriod="true"
    endpoint="membership_active" @reportGenerated="handleReportGenerated"
    :headers="['Date', 'Client', 'Phone', 'Email', 'Name', 'Status']"
    :fields="['date', 'client', 'phone', 'email', 'name', 'status']" :getPDF="getPDF" />

  <div v-if="generatedReport" class="generated-report">
    <StaffOverview :dynamicHeaders="dynamicHeaders" :processApiData="formattedMembershipServiceUsage"
      :location="generatedReport.location" :timePeriod="generatedReport.timePeriod" />
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';
import StaffOverview from '../../../../components/report/StaffOverview.vue';
import 'jspdf-autotable';

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);

const dynamicHeaders = ref([
  { key: 'date', title: 'Date', align: 'left', sortable: true },
  { key: 'client', title: 'Client', align: 'left', sortable: true },
  { key: 'phone', title: 'Phone', align: 'left', sortable: true },
  { key: 'email', title: 'Email', align: 'left', sortable: true },
  { key: 'name', title: 'Name', align: 'left', sortable: true },
  { key: 'status', title: 'Status', align: 'left', sortable: true },
]);

// Handle report generation
const handleReportGenerated = (data, location, timePeriod) => {
  generatedReport.value = {
    ...data,
    location,
    timePeriod,
  };
};

const getPDF = (doc, fields, reportData) => {
  // PDF doc header.
  const docHead = [dynamicHeaders.value.map(header => header.title)];

  // PDF doc body.
  const docBody = reportData.overview.map(oView => fields.map(field => oView[field]));

  // Overview table.
  doc.autoTable({
    head: docHead,
    body: docBody,
    startY: 40,
    theme: 'striped',
    styles: {
      cellPadding: 0.5,
      fontSize: 10,
    },
    margin: { top: 20 }
  });

  return true;
};

// Function to process the API response and convert it to an array for table rendering
const processApiData = (apiData) => {
  const tableData = [];

  apiData.overview.forEach(oView => {
    tableData.push({
      date: oView?.date ?? '-',
      client: oView?.client ?? '-',
      phone: oView?.phone ?? '-',
      email: oView?.email ?? '-',
      name: oView?.name ?? '-',
      status: oView?.status ?? '-',
    });
  });

  return tableData;
};

const formattedMembershipServiceUsage = computed(() => {
  return processApiData(generatedReport.value);
});
</script>

<style scoped>
.generated-report {
  display: flex;
  flex-direction: column;
}
</style>