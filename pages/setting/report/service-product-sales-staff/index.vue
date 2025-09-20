<template>
  <div>
    <ReportGenerator style="width: 70%;" title="Service & Products sales by staff"
      description="Shows the quantities and sales totals for services and products sold by each staff member."
      endpoint="sales_by_staff" :showLocation="true" :showTimePeriod="true" :showStaffSelect="true" :currency="currency"
      :headers="['Staff Name', '# Service', 'Service Amount', '# Product', 'Product Amount']"
      :fields="['staff_name', 'serviceQty', 'serviceAmount', 'productQty', 'productAmount']"
      @reportGenerated="handleReportGenerated" />

    <div v-if="generatedReport" class="generated-report">
      <!-- Pass calculated totals to StaffOverview -->
      <StaffOverview :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
        :staff="calculateTotalSales(generatedReport.overview)" pageTitle="Service & Products Sales By Staff"
        :dynamicHeaders="dynamicHeaders" :currency="currency" />
      <div v-for="staff in generatedReport.overview" :key="staff.staff_id">
        <StaffDetail :staff="staff" :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
          :services="generatedReport.staff_service?.filter(service => service.staff_id === staff.staff_id)"
          :products="generatedReport.staff_products?.filter(product => product.staff_id === staff.staff_id)" />
      </div>
    </div>
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator';
import StaffOverview from '../../../../components/report/StaffOverview';
import StaffDetail from '../../../../components/report/StaffDetail';

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);
const currency = ref(null)

const Servie_product_header = ref([
  { key: "staff_name", title: "Staff Member", align: "right", sortable: true, },
  { key: "serviceQty", title: "# Services", align: "left", sortable: true, },
  { key: "serviceAmount", title: "Service Sales", align: "left", sortable: true, },
  { key: "productQty", title: "# Products", align: "left", sortable: true, },
  { key: "productAmount", title: "Product Sales", align: "left", sortable: true, },
  { key: "totalSales", title: "Total Sales", align: "left", sortable: true, }
]);

// Define dynamic headers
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
