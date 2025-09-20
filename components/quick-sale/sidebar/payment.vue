<template>
    <!-- Gift Card Payment View -->
    <template v-if="currentView == 'gift-card-payment'">
        <GiftCardPayment 
            @current-view-update="currentView = 'payment'" 
            @apply-giftcard="applyGiftCard"
            :currentView="'gift-card-payment'" 
            :neededAmount="remainingAmt" 
            :servicesIds="servicesIds" 
        />
    </template>

    <!-- Main Payment View -->
    <div class="side-bar-container checkout-sidebar sale-sidebar appointment-sidebar" v-if="currentView === 'payment'">
        <v-card style="height:100vh">
            <!-- Header section with navigation and title -->
            <div class="sidebar-header">
                <v-icon @click="handleCurrentView('new-sale')" icon="mdi-keyboard-backspace" size="24" color="#566A7F" />
                <p class="card-title-text">Payment</p>
                <p />
            </div>

            <!-- Main content section with payment details -->
            <div class="sidebar-card-content">
                <div class="sidebar-card-main mt-8 font-color" style="height:100vh">
                    <!-- Subtotal display -->
                    <div class="d-flex justify-space-between mb-4">
                        <p class="black-font">Subtotal</p>
                        <h2 class="black-font">{{ businessState?.currency }}{{ calculations.subTotal }}</h2>
                    </div>

                    <!-- Taxes and fees display -->
                    <div class="d-flex justify-space-between mb-4">
                        <p class="black-font">Taxes & fees</p>
                        <h2 class="black-font">{{ businessState?.currency }}{{ calculations.taxes }}</h2>
                    </div>

                    <!-- Discount amount display -->
                    <div class="d-flex justify-space-between mb-4">
                        <p class="black-font">Discount</p>
                        <h2 class="black-font">{{ businessState?.currency }}{{ calculations.discountAmt }}</h2>
                    </div>

                    <!-- Deposit amount display -->
                    <div class="d-flex justify-space-between mb-4">
                        <p class="black-font">Deposited Amount</p>
                        <h2 class="black-font">{{ businessState?.currency }}{{ calculations.deposite }}</h2>
                    </div>

                    <!-- Total amount display -->
                    <div class="d-flex justify-space-between mb-4 total_price">
                        <h2 class="blue-font">Total</h2>
                        <h2 class="blue-font">{{ businessState?.currency }}{{ calculations.total }}</h2>
                    </div>

                    <!-- Error message for amount validation -->
                    <p class="red-text_ black-font" v-if="AmtError">
                        Amount specified is greater than the remaining balance.
                    </p>

                    <!-- List of applied payments -->
                    <div class="d-flex justify-space-between mb-4 total_price" v-for="(item, index) in payments">
                        <div class="d-flex ai-c">
                            <div>
                                <v-icon size="20" color="red" @click="removeAmt(index)">mdi-delete</v-icon>
                            </div>
                            <h2>{{ item.method.method }}</h2>
                        </div>
                        <h2>{{ businessState?.currency }}{{ item.amount }}</h2>
                    </div>

                    <!-- Remaining balance display -->
                    <div class="d-flex justify-space-between mb-4">
                        <p class="black-font">Remaining Balance</p>
                        <h2 class="black-font font-medium">{{ businessState?.currency }}{{ remainingAmt }}</h2>
                    </div>

                    <!-- Payment input section when balance remains -->
                    <template v-if="remainingAmt > 0">
                        <!-- Amount input field -->
                        <div class="d-flex justify-space-between mb-4">
                            <p class="black-font font-res">Amount to charge</p>
                            <v-text-field 
                                rounded 
                                class="amount-addition" 
                                :prefix="businessState?.currency"
                                color="#002478" 
                                type="number" 
                                v-model="amtToCharge" 
                                label="Amount" 
                                variant="outlined" 
                            />
                        </div>

                        <!-- Payment method buttons -->
                        <div class="btn-container">
                            <template v-for="item in methodsList">
                                <div @click="chargeAmt({ id: item.id, method: item.name })" v-ripple>
                                    <img :src=item.image alt="" width="40" />
                                    <p class="payment_mode">{{ item.name }}</p>
                                </div>
                            </template>
                        </div>
                    </template>

                    <!-- Checkout button when balance is fully paid -->
                    <template v-else>
                        <div class="select-service-btn-container d-flex justify-space-between btn-fixed--">
                            <div class="d-flex w-100 col-gap-2 buttons-container">
                                <v-btn color="#002478" @click="sale()" class="select-service-btn">
                                    <p class="btn-bottom-text-">Checkout</p>
                                </v-btn>
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script>
import GiftCardPayment from '@/components/quick-sale/sidebar/gift-card-payment.vue'
import { useTipsList } from '~/store/tips';

export default ({
    props: {
        currentView: { type: String },  // Controls current view state
        calculations: { type: Object },  // Contains all payment calculations
        servicesIds: { type: Object },  // Service IDs for gift card validation
        createSale: Function  // Function to handle sale creation
    },
    data() {
        return {
            payments: ref([]),  // Stores all payment entries
            businessState: {},  // Stores business configuration
            remainingAmt: ref(0),  // Tracks remaining payment amount
            amtToCharge: ref(0),  // Amount to be charged
            AmtError: ref(false),  // Error state for amount validation
            methodsList: ref([]),  // Available payment methods
            currentView: this.$props.currentView  // Current view state
        }
    },
    components: {
        GiftCardPayment
    },
    methods: {
        // Handles view navigation
        handleCurrentView(params) {
            this.$emit('current-view-update', params)
        },
        // Processes payment amount charges
        chargeAmt(method) {
            // Handle gift card payment separately
            if (method.id == 4) {
                this.currentView = 'gift-card-payment';
                return;
            }
            // Format and validate amount
            this.amtToCharge = parseFloat(this.amtToCharge).toFixed(2);
            if (parseFloat(this.amtToCharge) > parseFloat(this.remainingAmt)) {
                this.AmtError = true;
                return;
            }

            // Clear error and process payment
            this.AmtError = false;
            let isExists = 0;

            // Update existing payment method amount if exists
            this.payments.forEach(e => {
                if (e.method.id == method.id) {
                    isExists = 1;
                    e.amount = parseFloat(e.amount) + parseFloat(this.amtToCharge);
                }
            });

            // Add new payment method if doesn't exist
            if (isExists == 0) {
                this.payments.push({
                    method: method,
                    amount: parseFloat(this.amtToCharge)
                });
            }

            // Update remaining amount
            this.remainingAmt = parseFloat(this.remainingAmt) - parseFloat(this.amtToCharge);
            this.remainingAmt = parseFloat(this.remainingAmt).toFixed(2);
            this.amtToCharge = this.remainingAmt;
        },
        // Handles gift card payment application
        applyGiftCard(data) {
            this.currentView = 'payment';
            let method = {};

            // Find gift card payment method
            this.methodsList.forEach(e => {
                if (e.id == 4) {
                    method = { id: 4, method: e.name + ' (' + data.name + ')' }
                }
            });

            // Validate amount
            if (parseFloat(data.value) > parseFloat(this.remainingAmt)) {
                this.AmtError = true;
                return;
            }

            // Process gift card payment
            this.AmtError = false;
            this.payments.push({
                method: method,
                amount: parseFloat(data.value),
                type: data.type,
                giftcard_id: data.id
            });

            // Update remaining amount
            this.remainingAmt = parseFloat(this.remainingAmt) - parseFloat(data.value);
            this.remainingAmt = parseFloat(this.remainingAmt).toFixed(2);
            this.amtToCharge = this.remainingAmt;
        },
        // Removes payment amount
        removeAmt(index) {
            var amount = this.payments[index].amount;
            this.payments.splice(index, 1);
            this.remainingAmt = parseFloat(this.remainingAmt) + parseFloat(amount);
            this.remainingAmt = parseFloat(this.remainingAmt).toFixed(2);
            this.amtToCharge = this.remainingAmt;
        },
        // Completes sale process
        async sale() {
            await this.createSale(this.payments);
            const { emptyTipsList } = useTipsList();
            emptyTipsList();
            this.$emit('current-view-update', 'nulll')
        }
    },
    async created() {
        // Initialize payment amounts
        this.remainingAmt = parseFloat(this.$props.calculations.total).toFixed(2);
        this.amtToCharge = parseFloat(this.$props.calculations.total).toFixed(2);

        // Fetch payment methods
        const { getPaymentMethodList } = useQuickSale();
        var list = await getPaymentMethodList();
        this.methodsList = list.data;
    },
    beforeMount() {
        // Load business configuration
        const currency = localStorage.getItem("business");
        this.businessState = currency ? JSON.parse(currency) : {};
    },
});
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../pages/quick-sale/quick-sale.css" />
<style scoped>
.sidebar-card-content {
    overflow: hidden;
}

.sidebar-card-main p {
    font-size: 1.2rem;
}

.btn-container div:hover {
    background-color: #e9efff;
}

.font-res {
    display: flex;
    align-items: center;
    font-weight: 700;
    font-size: 1.5rem !important;
}

.sale-sidebar::before {
    position: fixed;
    content: "";
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.6);
    z-index: 0;
}

.btn-container {
    margin-top: 2rem;
}

.amount_change_ {
    border: .1rem solid #566A7F99;
    outline: none;
    padding: .5rem .8rem;
    width: 10rem;
    font-size: 1.2rem;
    border-radius: .4rem;
}

.red-text_ {
    color: #FC5A5A !important;
    font-size: 1.2rem !important;
    text-align: center;
    margin-bottom: .5rem;
}

.payment_mode {
    color: #002478;
}

.btn-fixed-- {
    position: absolute;
    left: 0;
    right: 0;
}

.btn-bottom-text- {
    font-size: 1rem !important;
}
</style>
<style scoped>
.amount-addition {
    min-width: 150px;
    max-width: 150px;
}
</style>