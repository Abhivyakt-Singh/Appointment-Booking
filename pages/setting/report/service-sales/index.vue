<template>
  <ReportGenerator title="Service Sales" description="Shows the quantities and sales totals of services."
    :showLocation="true" :showTimePeriod="true" :showIncludes="true" endpoint="service_sale"
    @reportGenerated="handleReportGenerated"
    :headers="['Service', 'Qty', 'Adjustment', 'Package Amount', 'Membership Amount', 'Sale']"
    :fields="['service', 'qty', 'adjustment', 'package_amount', 'membership_amount', 'sale']" :getPDF="getPDF" />

  <div v-if="generatedReport" class="generated-report">
    <!-- Pass calculated totals to StaffOverview -->
    <ServiceSales :name="'Overview'" :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
      :serviceSales="generatedReport.overview" :dynamicHeaders="dynamicHeaders" />

    <template v-if="(typeof generatedReport.sale_service === 'object')">
      <ServiceSales v-for="([key, value], index) in Object.entries(generatedReport.sale_service)" :key="index"
        :date="key" :serviceSales="value" :dynamicHeaders="dynamicHeaders" />
    </template>
  </div>
</template>


<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue'
import ServiceSales from '../../../../components/report/ServiceSales.vue'
import moment from 'moment';
import 'jspdf-autotable';

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);

const Service_Sales_header = ref([
  { key: "service", title: "Service", align: "left", sortable: true },
  { key: "qty", title: "Qty", align: "left", sortable: true },
  { key: "adjustment", title: "Adjustment", align: "left", sortable: true },
  { key: "package_amount", title: "Package Amount", align: "left", sortable: true },
  { key: "membership_amount", title: "Membership Amount", align: "left", sortable: true },
  { key: "sale", title: "Sale", align: "left", sortable: true },
])

// Headers for service sales table, for both PDF and preview on site.
const dynamicHeaders = Service_Sales_header;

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
  Object.entries(reportData?.sale_service).forEach(([date, objectOfServices], index) => {

    const docBody = [];

    Object.values(objectOfServices).forEach(service => {
      docBody.push(fields.map(field => service[field]));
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
}
</script>

<style scoped>
.generated-report {
  display: flex;
  flex-direction: column;
}
</style>