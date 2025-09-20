<template>
    <div class="side-bar-container sale-sidebar saleid-sidebar" v-if="currentView === 'sale-details'">
        <v-card style="height:100vh">
            <div class="sidebar-header invoice-sidebar">
                <v-icon @click="handleCurrentView('calendar')" icon="mdi-close" size="24" color="#566A7F"></v-icon>
                <p class="card-title-text invoice-card-title">
                    Sale Details
                </p>
                <p />
            </div>
            <div v-if="loading">
                <div v-for="item in 
                Array.from({ length: 15 }, (_, index) => ({ id: index }))
                " :key="item.id" class="skeleton mh1 skeleton-text skeleton-text__body"></div>
            </div>
            <div v-else class="sidebar-card-content">
                <div class="sidebar-card-main font-color font-medium mt-2 invoice-card-main">
                    <div class="text-center mb-8">
                        <h2 class="invoice-text mb-3 text-decoration-underline">INVOICE #{{ quickSaleData?.id }}</h2>
                        <!-- <h4 class="font-medium mb-2 black-font">{{ quickSaleData?.date }}</h4> -->
                        <div class="d-flex justify-space-around mb-4 border-b pb-3">
                            <p class="billed-text black-font" v-if="quickSaleData && quickSaleData.location">Location - 
                            <span class="capitalize-first">{{ quickSaleData?.location?.name }}</span>
                            </p>
                            <p class="billed-text black-font" v-if="quickSaleData && quickSaleData.customer">Billed to - 
                            <span class="capitalize-first">{{ quickSaleData?.customer?.name }}</span>
                            </p>
                            <p class="billed-text black-font" v-if="!quickSaleData.customer">Billed to - Guest</p>
                        </div>
                    </div>
                    <div class="d-flex justify-space-between mb-4 ">
                        <div class="black-font font-weight-bold">Item</div>
                        <div class="black-font font-weight-bold">Amount</div>
                    </div>

                    <div class="d-flex justify-space-between mb-4 border-b pb-4" v-for="item in quickSaleData?.items" :key="item.id">
                        <div v-if="item.type == 0 && item.detail">
                            <h3 class="black-font mb-2">Service: {{ item.detail.name }}</h3>
                            <p class="black-font">with <span class="bold-staff">{{ item.staff?.name }}</span></p>
                            <p class="black-font" v-for="mem in getMembership(item.detail.id)">{{ mem.membership?.name }}</p>
                            <p class="black-font" v-for="pack in getPackage(item.detail.id)">{{ pack.package?.name }}</p>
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
                        <h3 class="font-weight-bold black-font" v-if="item.detail">{{ item.quantity }} X ${{ item.amount * item.quantity }}</h3>
                    </div>
                    <div class="d-flex justify-space-between mb-4 pb-3">
                        <div class="black-font">Subtotal</div>
                        <div class="black-font">${{ quickSaleData?.subtotal }}</div>
                    </div>
                    <div class="d-flex justify-space-between mb-4 pb-3" v-for="tip in quickSaleData?.tips">
                        <div class="black-font">Tip({{ tip.staff?.name }})</div>
                        <div class="black-font">${{ tip.amount }}</div>
                    </div>
                    <div class="d-flex justify-space-between mb-4 pb-3">
                        <div class="black-font">Taxes</div>
                        <div class="black-font">${{ quickSaleData?.taxes }}</div>
                    </div>
                    <div class="d-flex justify-space-between mb-4 border-b pb-3">
                        <div class="black-font">Discount</div>
                        <div class="black-font">${{ quickSaleData?.discount }}</div>
                    </div>
                    <div class="d-flex justify-space-between mb-8 font-x-small">
                        <h2 class="blue-font">Total</h2>
                        <h2 class="blue-font">${{ quickSaleData.total }}</h2>
                    </div>
                    <div class="d-flex justify-space-between mb-3 pb-4 border-b after-total black-font"
                        v-for="payment in quickSaleData.payments" :key="payment.id">
                        <p v-if="payment.payment_modes_id != 4">{{ paymentMethod(payment.payment_modes_id) }} payment on 
                            {{ moment(payment.created_at.slice(0,10)).format('dddd DD MMMM, YYYY') }}<br /> at
                            {{ moment(payment.created_at.slice(11,19),'hh:mm:ss').format('hh:mm A') }}</p>
                        <p v-if="payment.payment_modes_id != 4">${{ payment.amount }}</p>
                    </div>
                    <div class="d-flex justify-space-between mb-3 pb-4 border-b after-total black-font"
                        v-for="cards in quickSaleData.giftCards" :key="cards.id">
                        <p>{{ cards.gift_card?.name }}</p>
                        <p>${{ cards.amount }}</p>                        
                    </div>
                    <div class="d-flex justify-space-between mb-3 pb-4 border-b after-total black-font"
                        v-for="cards in quickSaleData.customGiftCards" :key="cards.id">
                        <p>Custom Card</p>
                        <p>${{ cards.amount }}</p>                        
                    </div>
                    <!-- <div class="d-flex justify-space-between font-x-medium blue-font">
                        <h2>Balance</h2>
                        <h2>$0.00</h2>
                    </div> -->
                    <div class="d-flex justify-space-between after-total black-font">
                        <p>Sale Details :</p>
                    </div>
                    <div class="d-flex justify-space-between mb-3 pb-4 after-total black-font">
                        <p><v-icon icon="mdi-calendar" size="22"></v-icon> &nbsp;{{ quickSaleData?.date }}</p>
                    </div>
                    <div class="mb-3 pb-4 after-total black-font">
                        <p><v-icon icon="mdi-account" size="22"></v-icon> Created by {{ quickSaleData?.sales_by }}</p> on {{ quickSaleData?.created_at.slice(0,10) }} at {{ quickSaleData?.created_at.slice(11,19) }}
                    </div>
                </div>
            </div>
        </v-card>
        <v-navigation-drawer v-model="drawerVisible" class="font-medium font-weight-bold " location="bottom">
            <div class="drawer-content">
                <v-card class="font-color drawer">
                    <div class="d-flex justify-space-between">
                        <p>Email</p>
                        <img src="~/assets/images/send.png" alt="" width="24" />
                    </div>
                    <div class="d-flex justify-space-between">
                        <p>Print</p>
                        <img src="~/assets/images/printer.png" alt="" width="24" />
                    </div>
                    <div class="d-flex justify-space-between">
                        <p>Refund Item</p>
                        <img src="~/assets/images/3d-rotate.png" alt="" width="24" />
                    </div>
                    <div class="d-flex justify-space-between">
                        <p>Refund Amount</p>
                        <img src="~/assets/images/money-change.png" alt="" width="24" />
                    </div>
                    <div class="d-flex justify-space-between">
                        <p>Download PDF</p>
                        <img src="~/assets/images/down.png" alt="" width="24" />
                    </div>
                    <div class="d-flex justify-space-between border-b-0">
                        <p class="red-font">Void</p>
                        <img src="~/assets/images/cross.png" alt="" width="24" />
                    </div>
                </v-card>
                <v-card @click="drawerVisible = false" class="close-btn text-center">
                    <p class="blue-font">CLOSE</p>
                </v-card>
            </div>
        </v-navigation-drawer>
        <!-- <div class="select-service-btn-container d-block">
            <v-btn @click="drawerVisible = true" class="select-service-btn btn-border w-100">
                <p>
                    Actions
                </p>
            </v-btn>
            <v-btn color="#002478" class="select-service-btn w-100">
                <p>
                    Rebook Appointment
                </p>
            </v-btn>
        </div> -->
    </div>
</template>
<script setup>
import moment from 'moment'
const props = defineProps({
    currentView: {
        type: String,
        required: false
    },
    saleId: String
})

const drawerVisible = ref(false)
const quickSaleData = ref(null);
const loading = ref(false)
const totalTip = ref(0);

const emit = defineEmits(['current-view-update']);

const handleCurrentView = (view) => {
    emit('current-view-update', view);
}

const getMembership = (ser_id) => {
    return quickSaleData.value.memberships.filter(m => m.service_id == ser_id);
}

const getPackage = (ser_id) => {
    return quickSaleData.value.packages.filter(m => m.service_id == ser_id);
}

watch(() => props.saleId, async (newSaleId, oldSaleId) => {
    if (!newSaleId) return;
    loading.value = true
    const { getQuickSaleDetails } = useQuickSale()
    if (newSaleId) {
        var details = await getQuickSaleDetails({
            sales_id: newSaleId
        })
        quickSaleData.value = details.data;
        totalTip.value = 0;
        details.data.tips.forEach(e => {
            totalTip.value = totalTip.value + parseInt(e.amount);
        });
    }
    loading.value = false
});

const paymentMethod = (id) => {
    if(id == '1'){
        return 'Cash';
    }else if(id == '2'){
        return 'Front desk';
    }else if(id == '3'){
        return 'Credit Card';
    }else if(id == '4'){
        return 'Gift Card';
    }else if(id == '5'){
        return 'Deposit';
    }
}

</script>

<style scoped src="../../../pages/new-appointment.css"></style>
<style scoped src="../../../pages/quick-sale/quick-sale.css"></style>
<style scoped>
.billed-text{
    font-weight:  var(--font-weight-bold);
}
.capitalize-first{
    font-weight: var(--font-weight-normal);
}
.bold-staff{
    font-weight: 700;
}
</style>

