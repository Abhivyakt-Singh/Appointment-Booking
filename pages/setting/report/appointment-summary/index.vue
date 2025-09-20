<template>
    <ReportGenerator title="Appointment Summary" description="Shows appointment summary." endpoint="appt_summary"
        :showLocation="true" :showTimePeriod="true" :getPDF="getPDF" @reportGenerated="handleReportGenerated"
        :headers="['Location', 'Appointment', 'Services', 'Total Sale', 'Clients', 'New Client', 'Returning Client', 'No. Show Count', 'Cancel Count']"
        :fields="['location', 'appointment', 'services', 'total_sale', 'clients', 'new_client', 'returning_client', 'no_show_count', 'cancel_count']" />

    <div v-if="generatedReport" class="generated-report">
        <StaffOverview :dynamicHeaders="dynamicHeaders" :processApiData="formattedAppointmentSummary"
            :currency="currency" :location="generatedReport.location" :timePeriod="generatedReport.timePeriod" />
    </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';
import StaffOverview from '../../../../components/report/StaffOverview.vue';

useHead({ title: "Settings/Report" });

const currency = ref('');
const generatedReport = ref(null);

const dynamicHeaders = ref([
    { key: 'location', title: 'Location', align: 'left', sortable: true },
    { key: 'appointment', title: 'Appointment', align: 'left', sortable: true },
    { key: 'services', title: 'Services', align: 'left', sortable: true },
    { key: 'total_sale', title: 'Total Sale', align: 'left', sortable: true },
    { key: 'clients', title: 'Clients', align: 'left', sortable: true },
    { key: 'new_client', title: 'New Client', align: 'left', sortable: true },
    { key: 'returning_client', title: 'Returning Client', align: 'left', sortable: true },
    { key: 'no_show_count', title: 'No. Show Count', align: 'left', sortable: true },
    { key: 'cancel_count', title: 'Cancel Count', align: 'left', sortable: true },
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
            location: oView?.location,
            appointment: oView?.appointment,
            services: oView?.services,
            total_sale: `${currency.value} ${new Intl.NumberFormat().format(oView?.total_sale)}`,
            clients: oView?.clients,
            new_client: oView?.new_client,
            returning_client: oView?.returning_client,
            no_show_count: oView?.no_show_count,
            cancel_count: oView?.cancel_count,
        });
    });

    return tableData;
};

const formattedAppointmentSummary = computed(() => {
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