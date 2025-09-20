<template>
    <div class="overview-generate">
        <div v-if="date" class="table-header">
            <div class="italic-text">Date:</div>
            {{ date }}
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
import { VDataTable } from 'vuetify/labs/VDataTable';

const props = defineProps({
    date: String,
    dynamicHeaders: Array,
    customers: Array,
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

// Function to process the Customers data for table rendering.
const processApiData = (apiData, currency) => {
    const tableData = [];

    apiData.forEach((data) => {
        tableData.push({
            ...(String(data?.name) ? { name: data.name } : {}),
            ...(String(data?.gender) ? { gender: data.gender } : { gender: "-" }),
            ...(String(data?.age) ? { age: data.age } : { age: '-' }),
            ...(String(data?.phone) ? { phone: data.phone } : { phone: "-" }),
            ...(String(data?.email) ? { email: data.email } : { email: "-" }),
            ...(String(data?.sale) ? { sale: data.sale } : {}),
            ...(String(data?.revenue) ? { revenue: formatCurrency(data.revenue, currency) } : {}),
        })
    });

    return tableData;
};

// Computed property to format staff data including currency formatting
const formattedServiceSales = computed(() => {
    return processApiData(props.customers, currency.value);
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
.overview-generate {
    margin-top: 4rem;
    padding-top: 4rem;
    border-top: 2px solid #f1f3f2;
}

.font-weight-bold {
    font-weight: 600 !important;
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

.custom-table-ui th {
    font-weight: bold !important;
    font-size: 18px !important;
}

.table-header {
    font-size: 1.6rem;
    display: flex;
    gap: 10px;
    text-transform: capitalize;
}

.italic-text {
    font-style: italic;
    min-width: 7rem;
    text-transform: none;
}
</style>