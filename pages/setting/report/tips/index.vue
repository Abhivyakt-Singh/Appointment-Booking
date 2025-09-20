<template>
  <div>
    <ReportGenerator style="width: 70%;" title="Tips"
      description="Shows days off for staff members during the given date range." endpoint="tips_by_staff"
      :showLocation="true" :showTimePeriod="true" :showStaffSelect="true" :currency="currency"
      :headers="['Staff', '# Service', 'Tips', '# Product', 'Tips']"
      :fields="['staff_name', 'service_qty', 'service_tips', 'product_qty', 'product_tips']"
      @reportGenerated="handleReportGenerated" />

    <div v-if="generatedReport" class="generated-report">
      <StaffOverview :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
        :staff="calculateTotalTips(generatedReport.overview)" :pageTitle="`Tips By Staff`" :currency="currency"
        :dynamicHeaders="TipsHeader" />
    </div>
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator';
import StaffOverview from '../../../../components/report/StaffOverview';

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);
const currency = ref(null);

const TipsHeader = ref([
  { key: "staff_name", title: "Staff Member", align: "right", sortable: true, class: "font-weight-bold" },
  { key: "service_qty", title: "# Services", align: "left", sortable: true, class: "font-weight-bold" },
  { key: "service_tips", title: "Tips", align: "left", sortable: true, class: "font-weight-bold" },
  { key: "product_qty", title: "# Products", align: "left", sortable: true, class: "font-weight-bold" },
  { key: "product_tips", title: "Tips", align: "left", sortable: true, class: "font-weight-bold" },
  { key: "totalTips", title: "Total Tips", align: "left", sortable: true, class: "font-weight-bold" }
]);

const handleReportGenerated = (data, location, timePeriod) => {
  generatedReport.value = {
    ...data,
    location,
    timePeriod,
  };
};

// Compute total sales for services and products
const calculateTotalTips = (staffData) => {
  return staffData.map(staff => {
    const serviceTips = staff.service_tips;
    const productTips = staff.product_tips;
    const totalTips = serviceTips + productTips;
    return {
      ...staff,
      serviceTips,
      productTips,
      totalTips
    };
  });
};

onMounted(() => {
  const storedBusiness = JSON.parse(localStorage.getItem("business"));
  if (storedBusiness) {
    try {
      console.log(storedBusiness)
      if (storedBusiness.currency) {
        currency.value = storedBusiness.currency;
        console.log(currency.value, typeof currency.value)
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