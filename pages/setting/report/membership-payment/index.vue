<template>
  <ReportGenerator title="Membership Payments" description="Shows payments for new memberships and membership renewals."
    :showLocation="true" :showTimePeriod="true" :showIncludes="true" endpoint="membership_sale"
    @reportGenerated="handleReportGenerated" :headers="['Name', 'Membership', 'New', 'Adjustment', 'Sales']"
    :fields="['name', 'membership', 'new', 'adjustment', 'sales']" :getPDF="getPDF" />

  <div v-if="generatedReport" class="generated-report">
    <StaffOverview :dynamicHeaders="dynamicHeaders" :processApiData="formattedMembershipSales" :currency="currency"
      :location="generatedReport.location" :timePeriod="generatedReport.timePeriod" />

    <template v-if="typeof generatedReport.perDay === 'object'">
      <PerDaySales v-for="([key, value], index) in Object.entries(generatedReport?.perDay)" :key="index" :date="key"
        :serviceSales="value" :dynamicHeaders="dynamicHeaders" />
    </template>
  </div>
</template>


<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';
import StaffOverview from '../../../../components/report/StaffOverview.vue';
import PerDaySales from '../../../../components/report/PerDaySales.vue';
import moment from 'moment';
import 'jspdf-autotable';

useHead({ title: "Settings/Report" });

const currency = ref('');
const generatedReport = ref(null);

const dynamicHeaders = ref([
  { key: 'name', title: 'Name', align: 'left', sortable: true },
  { key: 'membership', title: 'Membership', align: 'left', sortable: true },
  { key: 'new', title: 'New', align: 'left', sortable: true },
  { key: 'adjustment', title: 'Adjustment', align: 'left', sortable: true },
  { key: 'sales', title: 'Sales', align: 'left', sortable: true },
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

  if (typeof reportData?.perDay !== 'object') return true;

  // Day wise table.
  Object.entries(reportData?.perDay).forEach(([date, objectOfPackageSales], index) => {

    const docBody = [];

    Object.values(objectOfPackageSales).forEach(packageSale => {
      docBody.push(fields.map(field => packageSale[field]));
    });

    let startY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 10 : 10;

    if (index === 0) {
      doc.addPage();
      startY = 10;
    }

    // Add formatted date at top of each page.
    const formattedDate = moment(date).format('D MMMM YYYY');
    doc.text(`Date: ${formattedDate}`, 10, startY);

    doc.autoTable({
      head: [dynamicHeaders.value.map(header => header.title)],
      body: docBody,
      startY: startY + 5,
      theme: 'striped',
      styles: {
        cellPadding: 0.5,
        fontSize: 10,
      },
      margin: { top: 20 },
    });
  })

  return true;
};

// Function to process the API response and convert it to an array for table rendering
const processApiData = (apiData) => {
  const tableData = [];

  apiData.overview.forEach(oView => {
    tableData.push({
      name: oView?.name ?? '-',
      membership: oView?.membership ?? '-',
      new: oView?.new ?? '-',
      adjustment: oView?.adjustment ?? '-',
      sales: oView?.sales ?? '-',
    });
  });

  return tableData;
};

const formattedMembershipSales = computed(() => {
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