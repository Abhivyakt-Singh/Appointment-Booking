<template>
  <ReportGenerator title="Gift Card Sales" description="Shows the quantities and sales totals of gift cards."
    endpoint="giftcard" :showLocation="true" :showTimePeriod="true" :getPDF="getPDF"
    @reportGenerated="handleReportGenerated" :headers="['Date', 'Sale', 'Name', 'Amount', 'Staff']"
    :fields="['date', 'sale', 'name', 'amount', 'staff']" />

  <div v-if="generatedReport" class="generated-report">
    <StaffOverview :dynamicHeaders="dynamicHeaders" :processApiData="formattedGiftCardSales" :currency="currency"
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
  { key: 'name', title: 'Name', align: 'left', sortable: true },
  { key: 'amount', title: 'Amount', align: 'left', sortable: true },
  { key: 'staff', title: 'Staff', align: 'left', sortable: true },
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
      date: oView?.date,
      sale: oView?.sale,
      name: oView?.name,
      amount: `${currency.value} ${new Intl.NumberFormat().format(oView?.amount)}`,
      staff: oView?.staff,
    });
  });

  return tableData;
};

const formattedGiftCardSales = computed(() => {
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