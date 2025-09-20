<template>
    <ReportGenerator title="Appointment List" description="Shows appointment List." endpoint="appt_list"
        :showLocation="true" :showTimePeriod="true" :getPDF="getPDF" @reportGenerated="handleReportGenerated"
        :headers="['ID', 'Client', 'Staff', 'Status', 'Created At', 'Date', 'Created By', 'Location', 'Cancellation Reason', 'Net Sale', 'Fee']"
        :fields="['apptId', 'client', 'staff', 'status', 'created_at', 'date', 'create_by', 'location', 'cancellation_reason', 'net_sale', 'fee_charge']" />

    <div v-if="generatedReport" class="generated-report">
        <StaffOverview :dynamicHeaders="dynamicHeaders" :processApiData="formattedAppointmentList" :currency="currency"
            :location="generatedReport.location" :timePeriod="generatedReport.timePeriod" />
    </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator.vue';
import StaffOverview from '../../../../components/report/StaffOverview.vue';
import moment from 'moment';

useHead({ title: "Settings/Report" });

const currency = ref('');
const generatedReport = ref(null);

const dynamicHeaders = ref([
    { key: 'apptId', title: 'ID', align: 'left', sortable: true },
    { key: 'client', title: 'Client', align: 'left', sortable: true },
    { key: 'staff', title: 'Staff', align: 'left', sortable: true },
    { key: 'status', title: 'Status', align: 'left', sortable: true },
    { key: 'created_at', title: 'Created At', align: 'left', sortable: true },
    { key: 'date', title: 'Date', align: 'left', sortable: true },
    { key: 'create_by', title: 'Created By', align: 'left', sortable: true },
    { key: 'location', title: 'Location', align: 'left', sortable: true },
    { key: 'cancellation_reason', title: 'Cancellation Reason', align: 'left', sortable: false },
    { key: 'net_sale', title: 'Net Sale', align: 'left', sortable: true },
    { key: 'fee_charge', title: 'Fee', align: 'left', sortable: true },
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
            apptId: oView?.apptId,
            client: oView?.client,
            staff: oView?.staff || '-',
            status: oView?.status,
            created_at: moment(oView?.created_at).format('YYYY-MM-DD'),
            date: oView?.date,
            create_by: oView?.create_by,
            location: oView?.location,
            cancellation_reason: oView?.cancellation_reason || '-',
            net_sale: `${currency.value} ${new Intl.NumberFormat().format(oView?.net_sale)}`,
            fee_charge: `${currency.value} ${new Intl.NumberFormat().format(oView?.fee_charge)}`,
        });
    });

    return tableData;
};

const formattedAppointmentList = computed(() => {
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