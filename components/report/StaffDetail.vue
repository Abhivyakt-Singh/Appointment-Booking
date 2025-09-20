<template>
  <div class="staff-generate">
    <div class="table-header">
      <div class="italic-text">Name:</div>
      {{ staff.staff_name }}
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
        <v-spacer />
        <v-text-field v-model="search" density="compact" label="Search" prepend-inner-icon="mdi-magnify"
          variant="solo-filled" flat hide-details single-line />
      </v-card-title>
      <v-divider />
      <v-data-table v-model:search="search" :items="servicesWithTotal" :headers="servicesHeader"
        :items-per-page="itemsPerPage" fixed-header class="custom-table-ui" />
    </v-card>
    <v-card flat>
      <v-card-title class="d-flex align-center pe-2">
        <v-spacer />
        <v-text-field v-model="search" density="compact" label="Search" prepend-inner-icon="mdi-magnify"
          variant="solo-filled" flat hide-details single-line />
      </v-card-title>
      <v-divider />
      <v-data-table v-model:search="search" :items="productsWithTotal" :headers="productHeader"
        :items-per-page="itemsPerPage" fixed-header class="custom-table-ui" />
    </v-card>
  </div>
</template>

<script setup>
import { VDataTable } from 'vuetify/labs/VDataTable';

const props = defineProps({
  staff: Object,
  location: String,
  timePeriod: String,
  services: Array,
  products: Array,
});

const search = ref('');
const itemsPerPage = ref(10);

// Calculate the total amount for each service
const calculateTotalAmount = (item, type) => {
  return item[`${type}_qty`] * item[`${type}_amount`];
};

// Compute the total quantity and total amount for all services
const totalServiceQty = computed(() => props.services.reduce((acc, service) => acc + (service.service_qty || 0), 0));
const totalServiceAdjustment = computed(() => props.services.reduce((acc, service) => acc + (service.product_adjustment || 0), 0));
const totalServicePackage = computed(() => props.services.reduce((acc, service) => acc + (service.applied_package || 0), 0));
const totalServiceMembership = computed(() => props.services.reduce((acc, service) => acc + (service.applied_membership || 0), 0));
const totalServiceAmount = computed(() => props.services.reduce((acc, service) => acc + calculateTotalAmount(service, 'service'), 0));

const totalProductQty = computed(() => props.products.reduce((acc, product) => acc + (product.product_qty || 0), 0));
const totalProductAdjustment = computed(() => props.products.reduce((acc, product) => acc + (product.product_adjustment || 0), 0));
const totalProductAmount = computed(() => props.products.reduce((acc, product) => acc + calculateTotalAmount(product, 'product'), 0));

const servicesHeader = [
  { key: 'service_name', title: 'Service Category/Service' },
  { key: 'service_qty', title: '# Service' },
  { key: 'product_adjustment', title: 'Adjustments' },
  { key: 'applied_package', title: 'Applied Packages' },
  { key: 'applied_membership', title: 'Applied Membership' },
  { key: 'service_amount', title: 'Sales' },
];

const productHeader = [
  { key: 'product_name', title: 'Product Category/Product' },
  { key: 'product_qty', title: '# Product' },
  { key: 'product_adjustment', title: 'Adjustments' },
  { key: 'product_amount', title: 'Sales' },
];

const servicesWithTotal = computed(() => {
  const services = props.services.map(service => ({
    ...service,
    service_amount: calculateTotalAmount(service, 'service'),
  }));

  // If service_name is empty, set it to "Service Name"
  services.forEach(service => {
    if (!service.service_name) {
      service.service_name = 'Service Name';
    }
  });

  // Add a row for total quantity and total amount for all services
  services.push({
    service_name: 'Total',
    service_qty: totalServiceQty.value,
    product_adjustment: totalServiceAdjustment.value,
    applied_package: totalServicePackage.value,
    applied_membership: totalServiceMembership.value,
    service_amount: totalServiceAmount.value,
  });

  return services;
});

const productsWithTotal = computed(() => {
  const products = props.products.map(product => ({
    ...product,
    product_amount: calculateTotalAmount(product, 'product'),
  }));

  // If product_name is empty, set it to "Product Name"
  products.forEach(product => {
    if (!product.product_name) {
      product.product_name = 'Product Name';
    }
  });

  // Add a row for total quantity and total amount for all products
  products.push({
    product_name: 'Total',
    product_qty: totalProductQty.value,
    product_adjustment: totalProductAdjustment.value,
    product_amount: totalProductAmount.value,
  });

  return products;
});
</script>

<style scoped>
.table-header {
  font-size: 1.3rem;
  display: flex;
  gap: 10px;
  text-transform: capitalize;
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

.italic-text {
  font-style: italic;
  min-width: 7rem;
  text-transform: none;
}

.custom-table-ui th {
  font-weight: bold !important;
  font-size: 18px !important;
}
</style>