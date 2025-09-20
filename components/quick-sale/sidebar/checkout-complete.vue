<template>
    <!-- Main checkout completion sidebar container -->
    <div class="side-bar-container month-sidebar" v-if="currentView === 'checkout-complete'">
        <v-card class="sidebar-card">
            <!-- Header section with close button and title -->
            <div class="sidebar-header">
                <v-icon @click="closeSidebar()" icon="mdi-close" size="24" color="#566A7F" />
                <p class="card-title-text">Sale Details</p>
            </div>

            <!-- Loading skeleton state -->
            <div v-if="loading">
                <div v-for="item in Array.from({ length: 15 }, (_, index) => ({ id: index }))" 
                    :key="item.id" 
                    class="skeleton mh1 skeleton-text skeleton-text__body" 
                />
            </div>

            <!-- Sale details content -->
            <div v-else class="sidebar-card-content">
                <div class="sidebar-card-main font-color font-medium mt-2 invoice-card-main">
                    <!-- Invoice header with ID and location -->
                    <div class="text-center mb-8">
                        <h2 class="invoice-text mb-3 text-decoration-underline">INVOICE #{{ quickSaleData?.id }}</h2>
                        <div class="d-flex justify-space-around mb-4 border-b pb-3">
                            <!-- Location display -->
                            <p class="billed-text black-font" v-if="quickSaleData && quickSaleData.location">
                                Location - <span class="capitalize-first">{{ quickSaleData?.location?.name }}</span>
                            </p>
                            <!-- Customer information -->
                            <p class="billed-text black-font" v-if="quickSaleData && quickSaleData.customer">
                                Billed to - <span class="capitalize-first">{{ quickSaleData?.customer?.name }}</span>
                            </p>
                            <p class="billed-text black-font" v-if="!quickSaleData.customer">Billed to - Guest</p>
                        </div>
                    </div>

                    <!-- Items header -->
                    <div class="d-flex justify-space-between mb-4 border-b pb-3">
                        <div class="black-font font-weight-bold">Item</div>
                        <div class="black-font font-weight-bold">Amount</div>
                    </div>

                    <!-- Sale items list -->
                    <div class="d-flex justify-space-between mb-5 border-b" 
                        v-for="item in quickSaleData?.items"
                        :key="item.id"
                    >
                        <!-- Service items -->
                        <div v-if="item.type == 0 && item.detail">
                            <h3 class="black-font mb-2">Service: {{ item.detail.name }}</h3>
                            <p class="black-font pb-4s">with {{ item.staff?.name }}</p>
                            <p class="black-font" v-for="mem in getMembership(item.detail.id)">
                                {{ mem.membership?.name }}
                            </p>
                            <p class="black-font" v-for="pack in getPackage(item.detail.id)">
                                {{ pack.package?.name }}
                            </p>
                        </div>

                        <!-- Appointment items -->
                        <div v-if="item.type == 1 && item.detail">
                            <h3 class="black-font mb-2">Appointment: {{ item.detail.appointment_id }}</h3>
                            <p>with {{ item.staff?.name }}</p>
                        </div>

                        <!-- Add-on items -->
                        <div v-if="item.type == 2 && item.detail">
                            <h3 class="black-font mb-2 capitalize-first">Add On:: {{ item.detail.addon_name }}</h3>
                            <p class="black-font">with {{ item.staff?.name }}</p>
                        </div>

                        <!-- Other item types (Products, Gift Cards, Packages, Memberships) -->
                        <div v-if="item.type != 0 && item.type != 1 && item.type != 2 && item.detail">
                            <h3 class="black-font mb-2">
                                <span v-if="item.type == 3">Products:: </span>
                                <span v-if="item.type == 4">Gift Card:: </span>
                                <span v-if="item.type == 5">Package:: </span>
                                <span v-if="item.type == 6">Membership:: </span>
                                {{ item.detail.name }}
                            </h3>
                            <p class="black-font pb-4">with {{ item.staff?.name }}</p>
                        </div>

                        <!-- Item amount -->
                        <h3 class="font-weight-bold black-font" v-if="item.detail">
                            {{ item.quantity }} X ${{ item.amount * item.quantity }}
                        </h3>
                    </div>

                    <!-- Summary section -->
                    <!-- Subtotal -->
                    <div class="d-flex justify-space-between mb-4 pb-3">
                        <div class="black-font">Subtotal</div>
                        <div class="black-font">${{ quickSaleData?.subtotal }}</div>
                    </div>

                    <!-- Tips -->
                    <div class="d-flex justify-space-between mb-4 pb-3" v-for="tip in quickSaleData?.tips">
                        <div class="black-font">Tip({{ tip.staff?.name }})</div>
                        <div class="black-font">${{ tip.amount }}</div>
                    </div>

                    <!-- Taxes -->
                    <div class="d-flex justify-space-between mb-4 pb-3">
                        <div class="black-font">Taxes</div>
                        <div class="black-font">${{ quickSaleData?.taxes }}</div>
                    </div>

                    <!-- Discount -->
                    <div class="d-flex justify-space-between mb-4 border-b pb-3">
                        <div class="black-font">Discount</div>
                        <div class="black-font">${{ quickSaleData?.discount }}</div>
                    </div>

                    <!-- Total amount -->
                    <div class="d-flex justify-space-between mb-8 font-x-medium">
                        <h2 class="blue-font">Total</h2>
                        <h2 class="blue-font">${{ quickSaleData.total }}</h2>
                    </div>

                    <!-- Payment details -->
                    <div class="d-flex justify-space-between mb-3 pb-4 border-b after-total black-font"
                        v-for="payment in quickSaleData.payments" :key="payment.id">
                        <p v-if="payment.payment_modes_id != 4">
                            {{ paymentMethod(payment.payment_modes_id) }} payment on
                            {{ moment(payment.created_at.slice(0, 10)).format('dddd DD MMMM, YYYY') }}<br />
                            at {{ moment(payment.created_at.slice(11, 19), 'hh:mm:ss').format('hh:mm A') }}
                        </p>
                        <p v-if="payment.payment_modes_id != 4">${{ payment.amount }}</p>
                    </div>

                    <!-- Gift card payments -->
                    <div class="d-flex justify-space-between mb-3 pb-4 border-b after-total black-font"
                        v-for="cards in quickSaleData.giftCards" :key="cards.id">
                        <p>{{ cards.gift_card?.name }}</p>
                        <p>${{ cards.amount }}</p>
                    </div>

                    <!-- Custom gift card payments -->
                    <div class="d-flex justify-space-between mb-3 pb-4 border-b after-total black-font"
                        v-for="cards in quickSaleData.customGiftCards" :key="cards.id">
                        <p>Custom Card</p>
                        <p>${{ cards.amount }}</p>
                    </div>

                    <!-- Sale metadata -->
                    <div class="d-flex justify-space-between after-total black-font">
                        <p>Sale Details :</p>
                    </div>
                    <div class="d-flex justify-space-between mb-3 pb-4 after-total black-font">
                        <p><v-icon icon="mdi-calendar" size="22" /> &nbsp;{{ quickSaleData?.date }}</p>
                    </div>
                    <div class="mb-3 pb-4 after-total black-font">
                        <p><v-icon icon="mdi-account" size="22"></v-icon> Created by {{ quickSaleData?.sales_by }}</p>
                        on {{ quickSaleData?.created_at.slice(0, 10) }} at {{ quickSaleData?.created_at.slice(11, 19) }}
                    </div>
                </div>
            </div>
        </v-card>

        <!-- Back button -->
        <div class="select-service-btn-container d-block">
            <v-btn color="#002478" variant="outlined" class="select-service-btn btn-border__ w-100"
                @click="closeSidebar()">
                <p>Back</p>
            </v-btn>
        </div>
    </div>
</template>

<script setup>
import moment from 'moment';

const props = defineProps({
    currentView: { type: String, required: true },  // Controls view visibility
    saleId: String,  // Sale identifier
    closeSidebar: Function  // Function to close sidebar
});

const quickSaleData = ref(null);  // Stores sale details
const loading = ref(false);  // Loading state tracker

// Event emitter and API composables
const emit = defineEmits(['current-view-update']);
const { getQuickSaleDetails } = useQuickSale()

// Get membership details for a service
const getMembership = (ser_id) => {
    return quickSaleData.value.memberships.filter(m => m.service_id == ser_id);
}

// Get package details for a service
const getPackage = (ser_id) => {
    return quickSaleData.value.packages.filter(m => m.service_id == ser_id);
}

// Get payment method name from ID
const paymentMethod = (id) => {
    const methods = {
        '1': 'Cash',
        '2': 'Front desk',
        '3': 'Credit Card',
        '4': 'Gift Card',
        '5': 'Deposit'
    };
    return methods[id] || '';
}

// Initial data fetch
onBeforeMount(async () => {
    loading.value = true
    if (props.saleId) {
        var details = await getQuickSaleDetails({ sales_id: props.saleId })
        quickSaleData.value = details.data;
    }
    loading.value = false
});
</script>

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
    width: 35rem;
    position: absolute;
    right: 0;
    top: 0;
    overflow: hidden;
    z-index: 110;
}

.sidebar-card-content {
    padding: 1rem 0;
}

.sidebar-card-main {
    height: 81vh;
    overflow-y: scroll;
    padding: 0 2rem;
}

.checkout-complete {
    background-color: #fff !important;
    z-index: 120;
}

.checkout-complete h2 {
    font-size: 2rem;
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
</style>