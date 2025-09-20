<template>
    <div class="overview-generate">
        <div class="table-header">
            <div class="italic-text">Name:</div>
            Overview
        </div>
        <div v-if="location" class="table-header">
            <div class="italic-text">Location{{ location.length > 1 ? '(s)' : '' }}:</div>
            {{ location }}
        </div>

        <div v-if="timePeriod" class="table-header">
            <div class="italic-text">Period:</div>
            {{ timePeriod }}
        </div>
        <v-card flat>
            <v-card-title class="d-flex align-center pe-2">
                <v-spacer></v-spacer>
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
    location: String,
    locations: Array,
    timePeriod: String,
    date: String,
    apiData: Object,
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

const dynamicHeaders = ref([
    { key: "date", title: "Date", align: "left", sortable: true },
    ...props.locations.filter(location => location.status === 1).map(location => ({
        key: location.name, title: location.name, align: "left", sortable: true
    })),
    { key: "total", title: "Total", align: "left", sortable: true }
]);


// Function to process the API response and convert it to an array for table rendering
const processApiData = (apiData, currency) => {
    const tableData = [];

    Object.entries(apiData.overview).forEach(([date, salesData]) => {
        const row = {
            date: date,
            total: formatCurrency(salesData.total, currency.value),
        };

        Object.entries(salesData).forEach(([locId, sales]) => {
            if (locId === 'total') {
                return;
            }

            let locObject = {};

            props.locations.forEach(value => {

                if (String(value.id) === String(locId)) {
                    locObject = value;
                }
            })

            const key = locObject['name'];
            row[key] = formatCurrency(sales, currency.value);
        })

        tableData.push(row);
    });

    const tableDataKeys = Object.keys(tableData[0]);

    dynamicHeaders.value = [
        { key: "date", title: "Date", align: "left", sortable: true },
        ...props.locations.filter(location => location.status === 1).map(location => ({
            key: location.name, title: location.name, align: "left", sortable: true
        })),
        { key: "total", title: "Total", align: "left", sortable: true }
    ]

    dynamicHeaders.value.forEach(head => {
        if (!tableDataKeys.includes(head.key)) {
            console.log(head.key)
            dynamicHeaders.value = dynamicHeaders.value.filter(header => header.key !== head.key);
        }
    })
    return tableData;
};

// Computed property to format staff data including currency formatting
const formattedServiceSales = computed(() => {
    return processApiData(props.apiData, currency);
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