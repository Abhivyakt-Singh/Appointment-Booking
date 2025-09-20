<template>
    <div class="overview-generate">
        <div v-if="name" class="table-header">
            <div class="italic-text">Name:</div>
            {{ name }}
        </div>
        <div v-if="location" class="table-header">
            <div class="italic-text">Location{{ location.length > 1 ? '(s)' : '' }}:</div>
            {{ location }}
        </div>
        <div v-if="date" class="table-header">
            <div class="italic-text">Date:</div>
            {{ formatDate(date) }}
        </div>
        <div v-if="timePeriod" class="table-header">
            <div class="italic-text">Period:</div>
            {{ timePeriod }}
        </div>
        <v-card flat>
            <v-card-title class="d-flex align-center pe-2">
                <v-spacer />
                <v-text-field v-model="search" density="compact" label="Search" prepend-inner-icon="mdi-magnify"
                    variant="solo-filled" flat hide-details single-line />
            </v-card-title>
            <v-divider />
            <v-data-table v-model:search="search" :items="formattedServiceSales" :headers="dynamicHeaders"
                class="custom-table-ui">
            </v-data-table>
        </v-card>
    </div>
</template>

<script setup>
import moment from 'moment';
import { VDataTable } from 'vuetify/labs/VDataTable';

const props = defineProps({
    name: String,
    location: String,
    timePeriod: String,
    date: String,
    serviceSales: Object,
    dynamicHeaders: Array
});

const currency = ref('');
const search = ref('');

// Function to format currency for a single value
const formatCurrency = (value, currency) => {
    if (currency) {
        return `${currency} ${new Intl.NumberFormat().format(value)}`;
    } else {
        return value;
    }
};

// Function to format date.
const formatDate = (date) => {
    return moment(date).format('D MMMM YYYY');
};

// Function to process the API response and convert it to an array for table rendering
const processApiData = (apiData, currency) => {
    const tableData = [];

    for (const value of Object.values(apiData)) {
        tableData.push({
            ...(String(value?.service) ? { service: value.service } : {}),
            ...(String(value?.qty) ? { qty: value.qty } : {}),
            ...(String(value?.adjustment) ? { adjustment: formatCurrency(value.adjustment, currency) } : {}),
            ...(String(value?.package_amount) ? { package_amount: formatCurrency(value.package_amount, currency) } : {}),
            ...(String(value?.membership_amount) ? { membership_amount: formatCurrency(value.membership_amount, currency) } : {}),
            ...(String(value?.sale) ? { sale: formatCurrency(value.sale, currency) } : {}),
        });
    }

    return tableData;
};

// Computed property to format staff data including currency formatting
const formattedServiceSales = computed(() => {
    return processApiData(props.serviceSales, currency.value);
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
.table-header {
    font-size: 1.3rem;
    display: flex;
    gap: 10px;
    text-transform: capitalize;
}

.font-weight-bold {
    font-weight: 600 !important;
}

.italic-text {
    font-style: italic;
    min-width: 7rem;
    text-transform: none;
}

:deep(.v-table__wrapper) {
    height: auto !important;
    overflow: visible !important;
}

:deep(.v-data-table-header__content) {
    font-size: 1.3rem;
    font-weight: 500;
}

:deep(.v-data-table__td) {
    font-size: 1.5rem;
}

:deep(.v-data-table-header__content) {
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-bold);
    color: var(--primary-color);
}

.overview-generate {
    margin-top: 4rem;
    padding-top: 4rem;
    border-top: 2px solid #f1f3f2;
}

.custom-table-ui th {
    font-weight: bold !important;
    font-size: 18px !important;
}
</style>