<template>
  <div>
    <ReportGenerator style="width: 70%;" title="Payment Summary"
      description="Shows the quantities and sales totals of services and products for each day." endpoint="payment_sale"
      :showLocation="true" :showTimePeriod="true" :currency="currency" :headers="['Payment Method', 'total', 'Amount']"
      :fields="['payment_modes_id', 'total', 'sum']" @reportGenerated="handleReportGenerated" />

    <div v-if="generatedReport" class="generated-report">
      <!-- Pass calculated totals to StaffOverview -->
      <StaffOverview :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
        :staff="generatedReport.overview" pageTitle="Payment Summary" :dynamicHeaders="dynamicHeaders"
        :currency="currency" />
    </div>
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator';
import StaffOverview from '../../../../components/report/StaffOverview';

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);
const currency = ref(null);

const Sales_Summary_header = ref([
  { key: "payment_modes_id", title: "Payment Method", align: "left", sortable: true },
  { key: "total", title: "Total", align: "left", sortable: true },
  { key: "sum", title: "Amount", align: "left", sortable: true },
]);

// Define dynamic headers
const dynamicHeaders = Sales_Summary_header;

// Handle report generation
const handleReportGenerated = (data, location, timePeriod) => {
  generatedReport.value = {
    ...data,
    location,
    timePeriod,
  };
};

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
  gap: 7rem;
}
</style>