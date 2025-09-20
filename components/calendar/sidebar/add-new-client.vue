<template>
    <div v-if="currentView === 'add-new-client'" class="side-bar-container add-client-sidebar appointment-sidebar">
        <v-card style="height:100vh">
            <div class="sidebar-header">
                <!-- Close button -->
                <v-icon @click="handleCurrentViewClick('customer')" icon="mdi-close" size="24" color="#566A7F"></v-icon>
                <p class="card-title-text">Add New Client</p>
            </div>
            <div class="sidebar-card-content">
                <div class="sidebar-card-main">
                    <!-- Client Input fields -->
                    <v-text-field v-model.trim="customerInfo.fname" class="details-input mb-4 mt-4" density="comfortable"
                        color="#002478" label="First Name" variant="outlined"
                        :rules="[(v) => !!v || 'First Name is required']" />
                    <v-text-field v-model.trim="customerInfo.lname" class="details-input mb-4" density="comfortable"
                        color="#002478" label="Last Name" variant="outlined"
                        :rules="[(v) => !!v || 'Last Name is required']" />
                    <v-text-field v-model.trim="customerInfo.email" class="details-input mb-4" type="email"
                        density="comfortable" color="#002478" label="Email" variant="outlined" />
                    <v-text-field v-model.trim="customerInfo.phone" class="details-input mb-4" density="comfortable"
                        color="#002478" label="Phone Number" type="number" variant="outlined" />
                </div>
            </div>
        </v-card>
        <div class="select-service-btn-container both-btn">
            <!-- Add and Invite button -->
            <v-btn class="select-service-btn btn-border" @click="onSubmitHandler(1)">
                <p>Add & Invite</p>
            </v-btn>
            <!-- Add button -->
            <v-btn @click="onSubmitHandler(0)" color="#002478" class="select-service-btn">
                <p>Add</p>
            </v-btn>
        </div>
    </div>
</template>

<script setup>
import { useToasterStore } from "@/store/toaster";
import { useClientStore } from '~/store/client';
const { createCustomer } = useCustomer();
const emit = defineEmits(['current-view-update', 'set-client']);
const store = useClientStore();
const toasterStore = useToasterStore();

const props = defineProps({
    context: { type: String },  // Context where the component is used (e.g., 'quick-sale', 'calendar')
    currentView: { type: String, required: false },  // Current view state
});

// Reactive data for customer information
const customerInfo = ref({
    fname: "",
    lname: "",
    phone: "",
    email: "",
    isInvite: 0
});

// Emits an event to update the current view
const handleCurrentViewClick = (params) => {
    emit('current-view-update', params);
};

// Handles form submission and client creation
const onSubmitHandler = async (isInvite) => {
    if (customerInfo?.value?.fname && customerInfo?.value?.lname) { // Check if first and last name are provided
        try {
            customerInfo.value.isInvite = isInvite;
            // Email validation if "Add & Invite" is clicked
            if (customerInfo.value.isInvite == 1 && (!customerInfo.value.email || customerInfo.value.email == "")) {
                toasterStore.error({ text: "Email is required" });
                return;
            }
            // Email format validation
            const validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
            if (customerInfo.value.email != "" && !customerInfo.value.email.match(validRegex)) {
                toasterStore.error({ text: "Email Is Not Valid" });
                return;
            }
            // Phone number format validation (10 digits)
            const mobileRegex = /^\d{10}$/;
            if (customerInfo.value.phone != "" && !customerInfo.value.phone.match(mobileRegex)) {
                toasterStore.error({ text: "Mobile Number Is Not Valid" });
                return;
            }

            const data = await createCustomer(customerInfo?.value); // API call to create customer
            if (data.status) {
                // Clear input fields after successful submission
                customerInfo.value = {
                    fname: "",
                    lname: "",
                    phone: "",
                    email: "",
                    isInvite: 0
                };
                // Handle different contexts (quick-sale, calendar, other)
                if (props.context === 'quick-sale') {
                    if (data) {
                        store.quickSaleData = data.data
                    }
                } else if (props.context == "calendar") {
                    if (data) {
                        emit('set-client', data.data);
                    }
                } else {
                    if (data) {
                        store.data = data.data
                    }
                }
                // Show success message
                toasterStore.success({ text: data.message });
                handleCurrentViewClick('new-sale');
            } else {
                toasterStore.error({ text: data.message });
            }
        } catch (error) {
            toasterStore.error({ text: "Something went wrong!" });
        }
    } else {
        toasterStore.error({ text: "Please Fill First & Last Name" });
    }
};
</script>

<style scoped src="../../../pages/new-appointment.css" />