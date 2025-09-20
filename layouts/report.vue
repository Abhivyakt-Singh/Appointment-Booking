<template>
  <div class="main">
    <MobileHeader title="Reports" toPage="/setting" blank_end=" " />
    <NewHeader fromPage="Setting" title="Reports" toPage="/setting" toCenterPage="/setting/report/payroll"
      rightArrow="true" />
    <div>
      <div class="card-container">
        <v-card class="card-left">
          <template v-slot:title>
            <div class="card-title-text title none">Reports</div>
          </template>
          <div class="left-card-container pa-4">
            <div v-for="(report, index) in reports" :key="index" class="report-card"
              :class="{ 'margin__top': index !== 0, 'active-card': report.show, 'disabled-card': report.disabled }">
              <div class="report__card-box" @click="toggleDropdown(index)">
                <h2 class="report-card-tittle">{{ report.title }}</h2>
                <v-icon icon="mdi-chevron-down" :class="`report-icon ${report.show ? 'rotate' : ''}`" />
              </div>
              <div :class="`dropdownCard ${report.show ? 'show-enlarge' : ''}`">
                <div class="dropdown">
                  <p class="dropDownText" v-for="item in report.dropdownItems" :key="item.name"
                    @click="!item.disabled && router.push(item.url); !item.disabled && toggleDropdown(index)"
                    :class="{ 'disabled-item': item.disabled }">{{ item.name }}</p>
                </div>
              </div>
            </div>
          </div>
        </v-card>
        <v-card class="card-right pa-4">
          <slot />
        </v-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import NewHeader from "../components/setting/newHeader.vue";

const router = useRouter();

const reports = ref([
  {
    title: 'Staff', show: false, icon: 'mdi-chevron-down', dropdownItems: [
      { name: 'Payroll', url: "/setting/report/payroll", disabled: true, },
      { name: 'Service & Products sales by staff', url: "/setting/report/service-product-sales-staff" },
      { name: 'Block Time', url: "/setting/report/block-time" },
      { name: 'Tips', url: "/setting/report/tips" }
    ]
  },
  {
    title: 'Sales', show: false, icon: 'mdi-chevron-down', dropdownItems: [
      { name: 'Sales Summary', url: 'sales-summary' },
      { name: 'Service sales', url: 'service-sales' },
      { name: 'Product Sales', url: 'product-sales' },
      { name: 'Sales by time period', url: 'sales-time-period' }
    ]
  },
  {
    title: 'Customer', show: false, icon: 'mdi-chevron-down', dropdownItems: [
      { name: 'Revenue by customer', url: 'revenue-customer' },
      { name: 'New customer joined', url: 'newcustomer-joined', disabled: true },
      { name: 'Returning customer', url: 'returning-customer', disabled: true }
    ]
  },
  {
    title: 'Gift Cards', show: false, icon: 'mdi-chevron-down', dropdownItems: [
      { name: 'Gift card usage', url: 'gift-card-usage' },
      { name: 'Gift card balances', url: 'gift-card-balances', disabled: true },
      { name: 'Gift card sales', url: 'gift-card-sales' }
    ]
  },
  {
    title: 'Packages', show: false, icon: 'mdi-chevron-down', dropdownItems: [
      { name: 'Package Usage', url: "package-usage" },
      { name: 'Outstanding packages', url: "outstanding-package", disabled: true },
      { name: 'Package sales', url: "package-sales" },
      { name: 'Package sales details', url: "package-sales-details" }
    ]
  },
  {
    title: 'Memberships', show: false, icon: 'mdi-chevron-down', dropdownItems: [
      { name: 'Membership Payment', url: "membership-payment" },
      { name: 'Membership service usage', url: "membership-service-usage" },
      { name: 'Memberships Started', url: "membership-started" },
      { name: 'Memberships Cancellation', url: "membership-cancellation", disabled: true }
    ]
  },
  {
    title: 'Appointment', show: false, icon: 'mdi-chevron-down', dropdownItems: [
      { name: 'Appointment Summary', url: 'appointment-summary' },
      { name: 'Appointment List', url: 'appointment-list' },
      { name: 'No. of cancel appointments', url: 'number-of-cancel-appointments' }
    ]
  },
  {
    title: 'Payments', show: false, icon: 'mdi-chevron-down', disabled: true, dropdownItems: [
      { name: 'Payment Summary', url: "payment-summary" },
      { name: 'Payment Details', url: "payment-details" },
      { name: 'Cash Drawer Activity', url: "cash-drawer-activity" },
      { name: 'Deposits Collected', url: "deposits-collected" },
      { name: 'Deposits Used', url: "deposits-used" }
    ]
  },
  {
    title: 'Inventory', show: false, icon: 'mdi-chevron-down', disabled: true, dropdownItems: [
      { name: 'Cost of Goods', url: 'cost-goods' },
      { name: 'Product Inventory', url: 'product-inventory' },
      { name: 'Product Usage', url: 'product-usage' }
    ]
  },
  {
    title: 'Business', show: false, icon: 'mdi-chevron-down', disabled: true, dropdownItems: [
      { name: 'Cashflow', url: 'cashflow' },
      { name: 'Business Intelligence : Appointments', url: 'bi-appointments' },
      { name: 'Business Intelligence : Sales', url: 'bi-sales' },
      { name: 'Business Intelligence : Forecast', url: 'bi-forecast' },
      { name: 'Client Retention', url: 'client-retention' },
      { name: 'Appointment Cancellation', url: 'appointment-cancellation' }
    ]
  }
]);

const toggleDropdown = (index) => {
  reports.value.forEach((report, i) => {
    if (i === index) {
      report.show = !report.show;
      report.icon = report.show ? 'mdi-chevron-up' : 'mdi-chevron-down';
    } else {
      report.show = false;
      report.icon = 'mdi-chevron-down';
    }
  });
};
</script>

<style scoped src="../pages/client/client.css" />
<style scoped src="../pages/setting/report/report.css" />
<style scoped>
.disabled-card {
  pointer-events: none;
  opacity: 0.5;
}

.card-container {
  max-width: none;
  margin: 0 5rem;
}

.card-left {
  flex: .6;
  min-width: 25rem;
}

.card-right {
  overflow: hidden scroll;
}

.disabled-item {
  pointer-events: none;
  opacity: 0.5;
}
</style>