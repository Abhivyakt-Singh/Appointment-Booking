<template>
  <div>
    <ReportGenerator style="width: 70%;" title="Payment Details"
      description="Shows the quantities and sales totals of services and products for each day."
      endpoint="payment_detail" :showLocation="true" :showTimePeriod="true" :currency="currency"
      :headers="['#sale ', 'Date', 'Client', 'Staff Members', 'Amount', 'Payment Method', 'Sale Total']"
      :fields="['id', 'date', 'client', 'staff', 'amount', 'payment', 'sale_amount']"
      @reportGenerated="handleReportGenerated" />

    <div v-if="generatedReport" class="generated-report">
      <!-- Pass calculated totals to StaffOverview -->
      <StaffOverview :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
        :staff="generatedReport.overview" pageTitle="Payment Details" :dynamicHeaders="dynamicHeaders"
        :currency="currency" />
    </div>
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator';
import StaffOverview from '../../../../components/report/StaffOverview';

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);
const currency = ref(null)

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

const Sales_Summary_header = ref([
  { key: "id", title: "#sale", align: "left", sortable: true },
  { key: "date", title: "Date", align: "left", sortable: true },
  { key: "client", title: "Client", align: "left", sortable: true },
  { key: "staff", title: "Staff Members", align: "left", sortable: true },
  { key: "amount", title: "Amount", align: "left", sortable: true },
  { key: "payment", title: "Payment Method", align: "left", sortable: true },
  { key: "sale_amount", title: "Sale Total", align: "left", sortable: true },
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
</script>

<style scoped>
.generated-report {
  display: flex;
  flex-direction: column;
  gap: 7rem;
}
</style>