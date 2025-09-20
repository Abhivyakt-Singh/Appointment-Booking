<template>
    <!-- Main invoice container with conditional view states -->
    <div :class="`side-bar-container month-sidebar saleid-sidebar`"
        v-if="props.currentView === 'checkout-complete' || props.currentView === 'sale-details'">
        <v-card style="height:100vh;" class="sidebar-card">
            <!-- Header section with navigation and title -->
            <div class="sidebar-header">
                <v-icon @click="handleCurrentView(props.currentView === 'checkout-complete' ? 'calendar' : 'calendar')"
                    icon="mdi-close" size="24" color="#566A7F" />
                <p class="card-title-text">Sale Details</p>
                <p />
            </div>

            <!-- Loading skeleton state -->
            <div v-if="loading">
                <div v-for="item in Array.from({ length: 15 }, (_, index) => ({ id: index }))" :key="item.id"
                    class="skeleton mh1 skeleton-text skeleton-text__body" />
            </div>

            <!-- Sale details content -->
            <div v-else class="sidebar-card-content" :style="{ padding: closeSidebar ? '1rem 0 15rem 0' : '' }"
                style="padding-bottom: 2rem">
                <div class="sidebar-card-main font-color font-medium mt-2 invoice-card-main">
                    <!-- Invoice header with completion status -->
                    <div class="text-center mb-8">
                        <!-- Completion indicator -->
                        <div class="completed-box" v-if="closeSidebar">
                            <img src="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/checkmarkgreen.png"
                                alt="">
                            <div class="com-text">Completed</div>
                        </div>

                        <!-- Invoice number and billing details -->
                        <h2 class="invoice-text mb-3 text-decoration-underline">Invoice #{{ quickSaleData?.id }}</h2>
                        <div class="d-flex justify-space-around mb-4 border-b pb-3 column-aligned">
                            <!-- Location and customer information -->
                            <p class="billed-text black-font" v-if="quickSaleData?.location">Location -
                                <span class="capitalize-first">{{ quickSaleData?.location?.name }}</span>
                            </p>
                            <p class="billed-text black-font" v-if="quickSaleData?.customer">Billed to -
                                <span class="capitalize-first">{{ quickSaleData?.customer?.name }}</span>
                            </p>
                            <p class="billed-text black-font" v-else>Billed to - Guest</p>
                        </div>
                    </div>

                    <!-- Items section header -->
                    <div class="d-flex justify-space-between mb-4 pb-2 border-b">
                        <div class="black-font font-weight-bold">Item</div>
                        <div class="black-font font-weight-bold">Amount</div>
                    </div>

                    <!-- Sale items list with dynamic rendering based on item type -->
                    <div v-for="item in quickSaleData?.items" :key="item.id" :class="['d-flex justify-space-between',
                        { ' mb-4 pb-4 border-b ': (item.detail) }
                    ]">
                        <div v-if="item.type == 0 && item.detail">
                            <h3 class="black-font mb-2">Service: {{ item.detail.name }}</h3>
                            <p class="black-font">with <span class="bold-staff">{{ item.staff?.name }}</span></p>
                            <p class="black-font" v-for="mem in getMembership(item.detail.id)">{{ mem.membership?.name
                                }}</p>
                            <p class="black-font" v-for="pack in getPackage(item.detail.id)">{{ pack.package?.name }}
                            </p>
                        </div>
                        <div v-if="item.type == 1 && item.detail">
                            <h3 class="black-font mb-2">Appointment: {{ item.detail.appointment_id }}</h3>
                            <p>with <span class="bold-staff">{{ item.staff?.name }}</span></p>
                        </div>
                        <div v-if="item.type == 2 && item.detail">
                            <h3 class="black-font mb-2 capitalize-first">Add On:: {{ item.detail.addon_name }}</h3>
                            <p class="black-font">with <span class="bold-staff">{{ item.staff?.name }}</span></p>
                        </div>
                        <div v-if="item.type != 0 && item.type != 1 && item.type != 2 && item.detail">
                            <h3 class="black-font mb-2">
                                <span v-if="item.type == 3">Products:: </span>
                                <span v-if="item.type == 4">Gift Card:: </span>
                                <span v-if="item.type == 5">Package:: </span>
                                <span v-if="item.type == 6">Membership:: </span>
                                {{ item.detail.name }}
                            </h3>
                            <p class="black-font">with <span class="bold-staff">{{ item.staff?.name }}</span></p>
                        </div>
                        <h3 class="font-weight-bold black-font" v-if="item.detail">{{ item.quantity }} X
                            {{ currencyView }}{{ item.amount * item.quantity }}</h3>
                    </div>
                    <div class="d-flex justify-space-between mb-4 pb-3">
                        <div class="black-font">Subtotal</div>
                        <div class="black-font">{{ currencyView }}{{ quickSaleData?.subtotal }}</div>
                    </div>
                    <div class="d-flex justify-space-between mb-4 pb-3" v-for="tip in quickSaleData?.tips">
                        <div class="black-font">Tip({{ tip.staff?.name }})</div>
                        <div class="black-font">{{ currencyView }}{{ tip.amount }}</div>
                    </div>
                    <div class="d-flex justify-space-between mb-4 pb-3">
                        <div class="black-font">Taxes</div>
                        <div class="black-font">{{ currencyView }}{{ quickSaleData?.taxes }}</div>
                    </div>
                    <div class="d-flex justify-space-between mb-4 border-b pb-3">
                        <div class="black-font">Discount</div>
                        <div class="black-font">{{ currencyView }}{{ quickSaleData?.discount }}</div>
                    </div>
                    <div class="d-flex justify-space-between mb-8 font-x-small">
                        <h2 class="blue-font">Total</h2>
                        <h2 class="blue-font">{{ currencyView }}{{ quickSaleData?.total }}</h2>
                    </div>
                    <div class="d-flex justify-space-between mb-3 pb-4 border-b after-total black-font"
                        v-for="payment in quickSaleData?.payments" :key="payment.id">
                        <p v-if="payment.payment_modes_id != 4">
                            {{ paymentMethod(payment.payment_modes_id) }} payment on
                            {{ formatDate(payment.created_at, 'dddd DD MMMM, YYYY') }}<br />
                            at {{ formatDate(payment.created_at, 'hh:mm A') }}
                        </p>
                        <p v-if="payment.payment_modes_id != 4">
                            {{ currencyView }}{{ payment.amount }}
                        </p>
                    </div>
                    <div class="d-flex justify-space-between mb-3 pb-4 border-b after-total black-font"
                        v-for="cards in quickSaleData?.giftCards" :key="cards.id">
                        <p>{{ cards.gift_card?.name }}</p>
                        <p>{{ currencyView }}{{ cards.amount }}</p>
                    </div>
                    <div class="d-flex justify-space-between mb-3 pb-4 border-b after-total black-font"
                        v-for="cards in quickSaleData?.customGiftCards" :key="cards.id">
                        <p>{{ cards.gift_card?.name }}</p>
                        <p>{{ currencyView }}{{ cards.amount }}</p>
                    </div>
                    <div class="d-flex justify-space-between after-total black-font">
                        <p class="sal-det-title">Sale Details:</p>
                    </div>
                    <div class="d-flex justify-space-between mt-5 mb-3 pb-4 after-total black-font">
                        <p class="sale-det-info d-flex"><v-icon icon="mdi-calendar" size="22" /> &nbsp;{{
                            moment(quickSaleData?.date, 'YYYY-MM-DD').format('DD MMM YYYY') }}</p>
                    </div>
                    <div class="mb-3 pb-4 after-total black-font">
                        <div class="sale-det-info d-flex">
                            <v-icon icon="mdi-account" size="22" />
                            Created by {{ capitalizeWords(quickSaleData?.sales_by) }}
                            {{ formatDate(quickSaleData?.created_at, 'dddd DD MMMM, YYYY') }}
                            at {{ formatDate(quickSaleData?.created_at, 'hh:mm A') }}
                        </div>
                    </div>
                </div>
            </div>
        </v-card>

        <!-- Done button -->
        <div class="select-service-btn-container d-block" v-if="closeSidebar">
            <v-btn color="#002478" variant="outlined" class="select-service-btn btn-border__ w-100 done-btn"
                @click="closeSidebar()">
                <p>Done</p>
            </v-btn>
        </div>
    </div>
</template>

<script setup>
import moment from 'moment';

const props = defineProps({
    currentView: { type: String, required: false },  // Controls view visibility
    saleId: String,  // Sale identifier
    closeSidebar: Function,  // Function to close sidebar
});

const quickSaleData = ref(null)  // Stores sale details
const loading = ref(false)  // Loading state tracker
const currencyView = ref(JSON.parse(localStorage.getItem('business')).currency || "")  // Business currency
const totalTip = ref(0)  // Total tips amount

// Event emitter initialization
const emit = defineEmits(['current-view-update']);

// View navigation handler
const handleCurrentView = (view) => {
    emit('current-view-update', view);
}

// Helper methods for data processing
const getMembership = (ser_id) => {
    return quickSaleData.value.memberships.filter(m => m.service_id == ser_id);
}

const getPackage = (ser_id) => {
    return quickSaleData.value.packages.filter(m => m.service_id == ser_id);
}

// Watch for saleId changes to fetch updated data
watch(() => props.saleId, async (newSaleId, oldSaleId) => {
    loading.value = true
    const { getQuickSaleDetails } = useQuickSale()
    if (newSaleId) {
        var details = await getQuickSaleDetails({
            sales_id: newSaleId
        });
        quickSaleData.value = details.data;
        totalTip.value = 0;
        details.data.tips.forEach(e => {
            totalTip.value = totalTip.value + parseInt(e.amount);
        });
    }
    loading.value = false
});

// Payment method name resolver
const paymentMethod = (id) => {
    const methods = {
        '1': 'Cash',
        '2': 'Front desk',
        '3': 'Credit Card',
        '4': 'Gift Card',
        '5': 'Deposit'
    }
    return methods[id] || ''
}

// Text capitalization helper
const capitalizeWords = (sentence) => {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

// Initial data fetch
onBeforeMount(async () => {
    loading.value = true;
    try {
        const { getQuickSaleDetails } = useQuickSale();
        if (props.saleId) {
            const details = await getQuickSaleDetails({
                sales_id: props.saleId
            });
    
            // Check if details and details.data exist
            if (details && details.data) {
                quickSaleData.value = details.data;
                totalTip.value = 0;
    
                // Check if tips exist and are an array
                if (Array.isArray(details.data.tips)) {
                    details.data.tips.forEach(e => {
                        totalTip.value += parseInt(e.amount);
                    });
                }
            } else {
                // Handle the case where details.data is undefined or doesn't contain expected properties;
                quickSaleData.value = null;
                totalTip.value = 0;
            }
        }
    } catch (error) {
        console.error('Error fetching quick sale details:', error);
    } finally {
        loading.value = false;
    }
});

// Date formatting helper
const formatDate = (dateString, format) => {
    return dateString ? moment(dateString).format(format) : ''
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../pages/quick-sale/quick-sale.css" />
<style scoped>
.billed-text {
    font-weight: var(--font-weight-bold);
}

.capitalize-first {
    font-weight: var(--font-weight-normal);
}

.bold-staff {
    text-transform: capitalize;
    font-weight: 700;
}
</style>
<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.sidebar-card {
    height: 100vh;
}

.select-service-btn-container {
    flex-direction: row !important;
    column-gap: 1rem;
}

.select-service-btn {
    flex: 1;
}

.side-bar-container {
    height: 100vh;
    position: absolute;
    right: 0;
    top: 0;
    overflow: hidden;
    z-index: 110;
}

.checkout-text {
    color: var(--green);
    font-size: var(--font-size-x-large) !important;
    padding-top: 1rem;
}

.com-text {
    color: var(--green);
    text-transform: uppercase;
    font-weight: 600;
    letter-spacing: 1px;
    font-size: var(--font-size-x-large);
}

.sidebar-card-content {
    padding: 1rem 0;
}

.sidebar-card-main {
    height: 81vh;
    overflow-y: scroll;
    padding: 0 2rem;
}

.btn-container {
    display: flex;
    -moz-column-gap: 1rem;
    column-gap: 1rem;
    row-gap: 1rem;
    flex-wrap: wrap;
    margin-top: 4rem;
}

.checkout-complete {
    background-color: #fff !important;
    z-index: 120;
}

.checkout-complete h2 {
    font-size: 2rem;
}

.pT {
    padding-top: 12rem;
}

.calendar-icon {
    border-radius: 50%;
    font-size: 7.25rem;
}

.select-service-btn-container {
    position: sticky;
    bottom: 0;
    right: 0;
    display: flex;
    padding: 0.8rem 1.2rem;
    z-index: 111;
}

.btn-border__ {
    margin-top: 1rem;
}

.btn-border__ p {
    color: #002478;
}

.blue-font {
    color: #002478;
}

.v-btn {
    letter-spacing: 0 !important;
}

.sal-det-title {
    font-size: 1.7rem;
}

.sale-det-info {
    width: 75%;
    display: flex;
    gap: 15px;
}

@media (min-width:950px) {
    .sidebar-card-main {
        overflow-y: visible !important;
    }

    .invoice-card-main {
        height: auto !important;
    }
}

@media (max-width:950px) {
    .pT {
        padding-top: 7rem;
    }

    .column-aligned {
        flex-direction: column;
    }
}

.done-btn {
    background-color: #002478;
}

.done-btn p {
    color: #fff !important;
}
</style>
