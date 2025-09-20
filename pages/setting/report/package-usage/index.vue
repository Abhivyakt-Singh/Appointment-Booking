<template>
  <ReportGenerator title="Package Usage" description="Shows the details of package usages." :showLocation="true"
    :showTimePeriod="true" @reportGenerated="handleReportGenerated" endpoint="package"
    :headers="['Date', 'Sale', 'Client', 'Name', 'Amount', 'Service']"
    :fields="['date', 'sale', 'client', 'name', 'amount', 'service']" :getPDF="getPDF" />

  <div v-if="generatedReport" class="generated-report">
    <StaffOverview :dynamicHeaders="dynamicHeaders" :processApiData="formattedServiceSales" :currency="currency"
      :location="generatedReport.location" :timePeriod="generatedReport.timePeriod" />
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';
import StaffOverview from '../../../../components/report/StaffOverview.vue';

useHead({ title: "Settings/Report" });

const currency = ref('');
const generatedReport = ref(null);

const dynamicHeaders = ref([
  { key: 'date', title: 'Date', align: 'left', sortable: true },
  { key: 'sale', title: 'Sale', align: 'left', sortable: true },
  { key: 'client', title: 'Client', align: 'left', sortable: true },
  { key: 'name', title: 'Name', align: 'left', sortable: true },
  { key: 'amount', title: 'Amount', align: 'left', sortable: true },
  { key: 'service', title: 'Service', align: 'left', sortable: true },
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
  // PDF doc header.
  const docHead = [dynamicHeaders.value.map(header => header.title)];

  // PDF doc table body
  const docBody = reportData.overview.map(oView => Object.values(oView).map(value => value));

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
      date: oView?.date,
      sale: oView?.sale,
      client: oView?.client,
      name: oView?.name,
      amount: `${currency.value} ${new Intl.NumberFormat().format(oView?.amount)}`,
      service: oView?.service,
    });
  });

  return tableData;
};

// Computed property to format staff data including currency formatting
const formattedServiceSales = computed(() => {
  return processApiData(generatedReport.value);
});

// Load currency from localStorage when this component mounts.
onMounted(() => {
  const storedBusiness = JSON.parse(localStorage.getItem("business"));
  if (storedBusiness) {
    try {
      if (storedBusiness.currency) {
        currency.value = storedBusiness.currency;
      }
    } catch (e) {
      console.error("Failed to parse business from localStorage", e);
    }
  }
});
</script>

<style scoped>
.generated-report {
  display: flex;
  flex-direction: column;
}
</style>
