<template>
    <!-- Main sidebar container for discount functionality -->
    <div class="side-bar-container sale-sidebar edit-item-sidebar" v-if="currentView === 'add-discount'">
        <v-card style="height:100vh">
            <!-- Header section with back button and title -->
            <div class="sidebar-header">
                <div>
                    <!-- Back button to return to new-sale view -->
                    <v-icon @click="handleCurrentView('new-sale')" icon="mdi-arrow-left" size="24" color="#566A7F" />
                </div>
                <p class="card-title-text">Add Discount</p>
            </div>

            <!-- Main content section -->
            <div class="sidebar-card-content">
                <div class="sidebar-card-main">
                    <!-- Discount type selection dropdown -->
                    <div class="d-flex mt-4 add_tip">
                        <v-select 
                            v-model="discountType" 
                            label="Discount Type" 
                            :items="['Fixed', 'Percentage']"
                            variant="outlined" 
                        />
                    </div>
                    <!-- Discount amount input field with dynamic icon and label -->
                    <div class="d-flex mt-4 add_tip">
                        <v-text-field
                            :append-inner-icon="discountType == 'Fixed' ? 'mdi-currency-usd' : 'mdi-percent-outline'"
                            class="mb-4" 
                            color="#002478"
                            :label="discountType == 'Fixed' ? 'Discount Amount ($)' : 'Discount Amount (%)'"
                            variant="outlined" 
                            v-model="discountAmt" 
                        />
                    </div>
                </div>
            </div>
        </v-card>

        <!-- Save button -->
        <div class="select-service-btn-container both-btn">
            <v-btn color="#002478" class="select-service-btn" @click="updateDiscount()">
                <p>Save</p>
            </v-btn>
        </div>
    </div>
</template>

<script setup>
// Initialize emitter for parent component communication
const emit = defineEmits(['current-view-update']);

const props = defineProps({
    currentView: { type: String, required: true },  // Current view state for conditional rendering
    handleUpdateDiscount: { type: Function },  // Function to handle discount updates in parent
    calculations: Object,  // Object containing calculation details
});

const discountAmt = ref(0);  // Stores the discount amount
const discountType = ref('Fixed');  // Stores the discount type (Fixed/Percentage)

// Handler to update discount and return to new-sale view
const updateDiscount = () => {
    // Call parent handler with current discount values
    props.handleUpdateDiscount(discountAmt.value, discountType.value);
    // Navigate back to new-sale view
    handleCurrentView('new-sale');
};

// Handler to emit view change events to parent
const handleCurrentView = (params) => {
    emit('current-view-update', params);
};

onMounted(() => {
    // Set initial values from props
    discountAmt.value = props.calculations.discount;
    discountType.value = props.calculations.discountType;
});
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.sidebar-header {
    display: grid;
    grid-template-columns: 1fr 5fr 1fr;
}

.card-title-text {
    display: flex;
    justify-content: center;
}
</style>