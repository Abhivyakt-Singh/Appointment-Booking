    <template>
      <div>
        <ReportGenerator style="width: 70%;" title="Sales-Summary"
          description="Shows the quantities and sales totals of services and products for each day."
          endpoint="sale_summary" :showLocation="true" :showTimePeriod="true" :showStaffSelect="true"
          :currency="currency"
          :headers="['Date', 'Total Sale', '# Service', 'Service Amount', '# Product', 'Product Amount', 'Net Total', 'Taxes', 'Tip', 'Gross Total']"
          :fields="['date', 'total_sale', 'product_qty', 'product_amount', 'service_qty', 'service_amount', 'net_total', 'taxes', 'tip', 'gross_total']"
          @reportGenerated="handleReportGenerated" />

        <div v-if="generatedReport" class="generated-report">
          <!-- Pass calculated totals to StaffOverview -->
          <StaffOverview :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
            :staff="generatedReport.overview" pageTitle="Sales Summary" :dynamicHeaders="dynamicHeaders"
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

const Sales_Summary_header = ref([
  { key: "date", title: "Date", align: "left", sortable: true },
  { key: "total_sale", title: "Total Sales", align: "left", sortable: true },
  { key: "product_qty", title: "# Products", align: "left", sortable: true },
  { key: "product_amount", title: "Product Sales", align: "left", sortable: true },
  { key: "service_qty", title: "# Services", align: "left", sortable: true },
  { key: "service_amount", title: "Service Sales", align: "left", sortable: true },
  { key: "net_total", title: "Net Total", align: "left", sortable: true },
  { key: "taxes", title: "Taxes", align: "left", sortable: true },
  { key: "tip", title: "Tip", align: "left", sortable: true },
  { key: "gross_total", title: "Gross Total", align: "left", sortable: true },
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