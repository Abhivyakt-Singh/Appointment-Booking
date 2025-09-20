<template>
  <ReportGenerator style="width: 70%;" title="Sales Time Period"
    description="Shows the service and product totals by day, week or month." endpoint="sale_period"
    :showLocation="true" :showTimePeriod="true" :showGroupBy="true" :groupOption="['day', 'week', 'month']"
    @reportGenerated="handleReportGenerated" :headers="dynamicHeaders" :fields="dynamicHeaders" :getPDF="getPDF" />

  <div v-if="generatedReport" class="generated-report">
    <SalesTimePeriodReport :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
      :apiData="generatedReport" :locations="locations" />
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';
import SalesTimePeriodReport from './SalesTimePeriodReport.vue';
const { locations } = useLocationsAndStaff();

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);

const dynamicHeaders = computed(() => [
  'Date',
  ...locations.value.filter(location => location.status === 1).map(location => ({
    key: location.name, 
    title: location.name, 
    align: "left", 
    sortable: true
  })),
  'Total',
]);

const handleReportGenerated = (data, location, timePeriod) => {
  generatedReport.value = {
    ...data,
    location,
    timePeriod,
  };
};

// Function to get pdf body for this specific module.
const getPDF = (doc, fields, reportData) => {
  let reportDataKeys = [];

  Object.keys(Object.values(reportData.overview)[0]).forEach(key => {
    if (key !== 'total') {
      reportDataKeys.push(key)
    }
  })

  reportDataKeys = reportDataKeys.map(reportDataKey => (locations.value.find(location => String(location.id) === String(reportDataKey))).name);

  const headers = ['Date', ...reportDataKeys, 'Total'];

  // PDF doc header.
  const docHead = [headers];

  // PDF doc table body
  const docBody = Object.entries(reportData.overview).map(([date, salesData]) => {
    const row = [];

    row.push(date);

    Object.entries(salesData).forEach(([locId, sales]) => {
      if (locId === 'total') {
        return;
      }

      row.push(sales);
    })

    row.push(salesData.total);

    return row;
  });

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

// onMounted(async () => {
//   await fetchLocations();
// })
</script>

<style scoped>
.generated-report {
  display: flex;
  flex-direction: column;
}
</style>