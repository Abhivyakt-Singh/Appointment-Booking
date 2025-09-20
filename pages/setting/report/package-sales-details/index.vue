<template>
  <ReportGenerator title="Package Sales Details" description="Shows details for each sale of a package."
    :showLocation="true" :showTimePeriod="true" :showIncludes="true" endpoint="package_sale"
    @reportGenerated="handleReportGenerated" :headers="['Sale', 'Date', 'Client', 'Package', 'Price', 'Sold By']"
    :fields="['sale', 'date', 'client', 'package', 'price', 'soldBy']" :getPDF="getPDF" />

  <div v-if="generatedReport" class="generated-report">
    <StaffOverview :dynamicHeaders="dynamicHeaders" :processApiData="formattedPackageSales" :currency="currency"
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
  { key: 'sale', title: 'Sale', align: 'left', sortable: true },
  { key: 'date', title: 'Date', align: 'left', sortable: true },
  { key: 'client', title: 'Client', align: 'left', sortable: true },
  { key: 'package', title: 'Package', align: 'left', sortable: true },
  { key: 'price', title: 'Price', align: 'left', sortable: true },
  { key: 'soldBy', title: 'Sold By', align: 'left', sortable: true },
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
      sale: oView?.sale ?? '-',
      date: oView?.date ?? '-',
      client: oView?.client ?? '-',
      package: oView?.package ?? '-',
      price: `${currency.value} ${new Intl.NumberFormat().format(oView?.price || 0)}`,
      soldBy: oView?.soldBy ?? '-',
    });
  });

  return tableData;
};

const formattedPackageSales = computed(() => {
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