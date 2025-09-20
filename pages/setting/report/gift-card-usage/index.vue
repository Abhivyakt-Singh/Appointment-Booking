<template>
  <ReportGenerator style="width: 70%;" title="Gift Card Usage"
    description="Shows payroll information for staff members." endpoint="giftcard" :showLocation="true"
    :showTimePeriod="true" :currency="currency"
    :headers="['Date', 'sale#', 'Gift card#', 'Amount', 'Service staff member']"
    :fields="['date', 'sale', 'name', 'amount', 'staff']" @reportGenerated="handleReportGenerated" />
  <div v-if="generatedReport" class="generated-report">
    <!-- Pass calculated totals to StaffOverview -->
    <StaffOverview :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
      :staff="calculateTotalSales(generatedReport.overview)" pageTitle="Gift Card Usage"
      :dynamicHeaders="dynamicHeaders" :currency="currency" />
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';
import StaffOverview from '../../../../components/report/StaffOverview';

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);
const currency = ref(null);
const Servie_product_header = ref([
  { key: "date", title: "Date", align: "right", sortable: true, },
  { key: "sale", title: "sale#", align: "left", sortable: true, },
  { key: "name", title: "Gift card #", align: "left", sortable: true, },
  { key: "amount", title: "Amount", align: "left", sortable: true, },
  { key: "staff", title: "Service staff member", align: "left", sortable: true, },
]);

const dynamicHeaders = Servie_product_header;

// Handle report generation
const handleReportGenerated = (data, location, timePeriod) => {
  generatedReport.value = {
    ...data,
    location,
    timePeriod,
  };
};

// Compute total sales for services and products
const calculateTotalSales = (staffData) => {
  return staffData.map(staff => {
    const serviceTotal = staff.serviceAmount;
    const productTotal = staff.productAmount;
    const totalSales = serviceTotal + productTotal;
    return {
      ...staff,
      serviceTotal,
      productTotal,
      totalSales
    };
  });
};

onMounted(() => {
  const storedBusiness = JSON.parse(localStorage.getItem("business"));
  if (storedBusiness) {
    try {
      if (storedBusiness.currency) {
        currency.value = storedBusiness.currency;
        console.log(currency.value)
      }
    } catch (e) {
      console.error("Failed to parse business from localStorage", e);
    }
  }
});
</script>