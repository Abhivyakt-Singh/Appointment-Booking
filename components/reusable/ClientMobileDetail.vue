<template>
    <div class="back-overlay">
        <!-- Back overlay to close the sidebar when user clicks outside of the sidebar -->
        <div style="position: fixed; height: 100vh; width: 100vw; z-index: -1;" @click="emit('resetClientId')" />

        <v-card class="card-right active">
            <!-- Close sidebar button (icons based on screen size and current view) -->
            <button v-if="!customerLoading || customer" class="back-btn" @click="handleArrowBtnClick">
                <v-icon v-if="isMobile || currentView !== 'view-client'" icon="mdi-keyboard-backspace"
                    color="#566A7F" />
                <v-icon v-else icon="mdi-close" size="24" color="#566A7F" />
            </button>

            <!-- Loader Skeleton -->
            <div v-if="customerLoading || !customer">
                <div class="ph-1 pv-1 loader-big-container">
                    <div class="skeleton skeleton-text edit-loading" style="height: 36px;width: 64px;" />
                    <div class="loader-header-box">
                        <div class="skeleton skeleton-round avatar-loader" />
                        <div class="skeleton skeleton-text" style="height: 24px;width: 120px;margin-top: 1.6rem;" />
                    </div>
                    <div class="loader-links-box">
                        <div class="loader-box">
                            <div class="skeleton skeleton-round avatar-loader" />
                            <div class="skeleton skeleton-text" style="width: 30px;height: 12px;" />
                        </div>
                        <div class="loader-box">
                            <div class="skeleton skeleton-round avatar-loader" />
                            <div class="skeleton skeleton-text" style="width: 30px;height: 12px;" />
                        </div>
                        <div class="loader-box">
                            <div class="skeleton skeleton-round avatar-loader" />
                            <div class="skeleton skeleton-text" style="width: 30px;height: 12px;" />
                        </div>
                    </div>
                    <div class="skeleton skeleton-text " style="height: 130px;margin-top: 0px;border-radius:.625rem;" />

                    <div class="loader-tabs-container">
                        <div class="skeleton skeleton-text" style="height: 48px;margin-top: 0px" />
                        <div class="lower-list-loader">
                            <div class="skeleton skeleton-text" style="height: 18px;width: 100px;margin-bottom:0px;" />
                            <div class="skeleton skeleton-text" style="height: 18px;width: 70px;margin-top: .5rem" />
                        </div>
                        <div class="skeleton skeleton-text" style="height: 90px;border-radius:.625rem;" />
                        <div class="skeleton skeleton-text" style="height: 90px;border-radius:.625rem;" />
                        <div class="skeleton skeleton-text" style="height: 90px;border-radius:.625rem;" />
                    </div>
                </div>
            </div>

            <div v-else class="card-main">
                <div class="top-container" v-if="customer">
                    <!-- Edit Client button -->
                    <NuxtLink class="edit-btn client-edit-btn" :to="clientEditUrl"
                        v-if="isPermissionGrantHandler('edit_customer')">
                        <v-btn class="client-edit">
                            <v-icon icon="mdi-pencil" size="22" color="#002478" />
                        </v-btn>
                    </NuxtLink>

                    <div class="info-container">
                        <div class="info-centered" style="display:flex">
                            <div v-if="currentView === 'view-client'">
                                <div class="client-info-container">
                                    <div class="avatar-container">
                                        <img v-if="customer.image" class="avatar-img apply-border" :src="customer.image"
                                            alt="Image" />
                                        <h1 class="capitalize-first apply-border client-avatar" v-else>{{
                                            customer.fname.at() }}</h1>
                                    </div>
                                    <h5 class="client-name capitalize-first">{{ customer.name }}</h5>
                                </div>
                                <div class="action-btns">
                                    <nuxt-link
                                        :class="`action-btn-container ${isPermissionGrantHandler('view_contact_details') ? '' : 'disabled'}`"
                                        :to="'tel:' + customer.phone">
                                        <div v-ripple class="action-btn">
                                            <v-icon icon="mdi-phone" size="26" color="#fff" />
                                        </div>
                                        <span> Call </span>
                                    </nuxt-link>
                                    <nuxt-link
                                        :class="`action-btn-container ${isPermissionGrantHandler('view_contact_details') ? '' : 'disabled'}`"
                                        :to="'sms:' + customer.phone">
                                        <div v-ripple class="action-btn">
                                            <v-icon icon="mdi-message-processing" size="26" color="#fff" />
                                        </div>
                                        <span> Text </span>
                                    </nuxt-link>
                                    <nuxt-link
                                        :class="`action-btn-container ${isPermissionGrantHandler('view_contact_details') ? '' : 'disabled'}`"
                                        :to="'mailto:' + customer.email">
                                        <div v-ripple class="action-btn">
                                            <v-icon icon="mdi-email" size="26" color="#fff" />
                                        </div>
                                        <span> Email </span>
                                    </nuxt-link>
                                </div>

                                <v-card class="info-card">
                                    <div class="row-container cen-align">
                                        <div class="single-info">
                                            <span> Appointments </span>
                                            <h5>{{ customer.appointments.length }}</h5>
                                        </div>
                                        <div class="single-info">
                                            <span> No-shows </span>
                                            <h5>{{ apptStatus.noShow }}</h5>
                                        </div>
                                        <div class="single-info">
                                            <span> Cancellations </span>
                                            <h5>{{ apptStatus.cancle }}</h5>
                                        </div>
                                        <div class="single-info">
                                            <span> Total Revenue </span>
                                            <h5>{{ businessState?.currency }} {{ revenue.toFixed(2) }}</h5>
                                        </div>
                                        <div class="single-info">
                                            <span> Last Visit </span>
                                            <h5>{{ customer.last_visit ? moment(customer.last_visit.slice(0,
                                                10)).format('D MMM YYYY') :
                                                '---'
                                                }}</h5>
                                        </div>
                                        <div class="single-info">
                                            <span> Joined </span>
                                            <h5>{{ moment(customer.created_at.slice(0, 10)).format('D MMM YYYY') }}</h5>
                                        </div>
                                    </div>
                                </v-card>
                            </div>

                            <div v-if="currentView === 'client-info'" class="info-card-"
                                style="height: auto; overflow: hidden;flex: 1; display: flex; flex-direction: column; width: 100%;">
                                <v-tabs v-model="tab" color="#002478" align-tabs="center">
                                    <v-tab class="tab-container" value="1"
                                        :disabled="!isPermissionGrantHandler('view_appointment')">
                                        <span class="tab-text"> Appointments </span>
                                    </v-tab>
                                    <v-tab class="tab-container" value="2"
                                        :disabled="!isPermissionGrantHandler('view_client_note')">
                                        <span class="tab-text"> Client Notes </span>
                                    </v-tab>
                                    <v-tab class="tab-container" value="3"
                                        :disabled="!isPermissionGrantHandler('view_payment')">
                                        <span class="tab-text"> Payments </span>
                                    </v-tab>
                                    <v-tab class="tab-container" value="4"
                                        :disabled="!isPermissionGrantHandler('view_membership')">
                                        <span class="tab-text">Memberships</span>
                                    </v-tab>
                                    <v-tab class="tab-container" value="5"
                                        :disabled="!isPermissionGrantHandler('view_package')">
                                        <span class="tab-text"> Packages </span>
                                    </v-tab>
                                    <v-tab class="tab-container" value="6"
                                        :disabled="!isPermissionGrantHandler('view_gift_card')">
                                        <span class="tab-text"> Gift Cards </span>
                                    </v-tab>
                                </v-tabs>

                                <v-window v-model="tab" style="flex: 1; overflow: scroll;">
                                    <v-window-item value="1" class="sub-tab">
                                        <!-- Tabs for Upcoming and Past appointments -->
                                        <v-tabs v-model="appointmentTab" color="#002478" align-tabs="center">
                                            <v-tab value="upcoming" class="tab-container">Upcoming ({{
                                                appts.upcoming.length }})</v-tab>
                                            <v-tab value="past" class="tab-container">Past ({{ appts.past.length
                                                }})</v-tab>
                                        </v-tabs>

                                        <!-- Display upcoming or past appointments based on selected appointment tab -->
                                        <v-window v-model="appointmentTab">
                                            <!-- Upcoming Appointments -->
                                            <v-window-item value="upcoming">
                                                <div class="scroll__">
                                                    <!-- Check if there are no upcoming appointments -->
                                                    <div v-if="appts.upcoming.length === 0" class="no-appointments">
                                                        <v-icon color="#b0b0b0" size="64">mdi-calendar-search</v-icon>
                                                        <p>No upcoming appointments found</p>
                                                    </div>
                                                    <!-- Loop over upcoming appointments if they exist -->
                                                    <div v-else>
                                                        <div class="sidebar-card-main mt-2"
                                                            v-for="item in appts.upcoming" :key="item.id">
                                                            <AppointmentCard :appointment="item"
                                                                :handleAppointmentSelect="handleAppointmentSelect" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </v-window-item>

                                            <!-- Past Appointments -->
                                            <v-window-item value="past">
                                                <div class="scroll__">
                                                    <!-- Check if there are no past appointments -->
                                                    <div v-if="appts.past.length === 0" class="no-appointments">
                                                        <v-icon color="#b0b0b0" size="64">mdi-calendar-search</v-icon>
                                                        <p>No past appointments found</p>
                                                    </div>
                                                    <!-- Loop over past appointments if they exist -->
                                                    <div v-else>
                                                        <div class="sidebar-card-main mt-2" v-for="item in appts.past"
                                                            :key="item.id">
                                                            <AppointmentCard :appointment="item"
                                                                :handleAppointmentSelect="handleAppointmentSelect" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </v-window-item>
                                        </v-window>
                                        <div style="height: 20vh" />
                                    </v-window-item>

                                    <v-window-item value="2" class="sub-tab">
                                        <div class="tab-container">
                                            <!-- If no notes exist, show Add Client Notes button -->
                                            <div v-if="!customer.notes && !isEditing" class="client-btn-container">
                                                <v-btn color="#002478" class="select-service-btn"
                                                    @click="startAddingNote">
                                                    <p class="delete_text" style="color:#fff">Add Client Notes</p>
                                                </v-btn>
                                            </div>

                                            <!-- Textarea: Show existing notes (if any) or allow adding new ones -->
                                            <v-textarea v-if="isEditing || customer.notes"
                                                label="Write your note here..." variant="outlined" v-model="editedNote"
                                                auto-grow class="msg-box" @input="onNoteChange"></v-textarea>

                                            <!-- Buttons: Show Edit if not editing, otherwise show Update and Delete -->
                                            <div class="client-btn-container" v-if="customer.notes && !isEditing">
                                                <!-- Show Edit button when note exists and not in edit mode -->
                                                <v-btn color="#002478" class="select-service-btn" @click="startEditing">
                                                    <p class="delete_text" style="color:#fff">Edit</p>
                                                </v-btn>
                                            </div>

                                            <!-- save button when adding note -->
                                            <div class="client-btn-container" v-if="!customer.notes && isEditing">
                                                <!-- Show save button when note not exists and in edit mode -->
                                                <v-btn color="#002478" class="select-service-btn" @click="updateNotes">
                                                    <p class="delete_text" style="color:#fff">Save</p>
                                                </v-btn>
                                            </div>

                                            <!-- Buttons for Update and Delete when editing -->
                                            <div class="dlt-updtate-btn" v-if="isEditing && customer.notes">
                                                <div class="client-btn-container">
                                                    <v-btn color="#002478" class="select-service-btn"
                                                        @click="updateNotes">
                                                        <p class="delete_text" style="color:#fff">Update</p>
                                                    </v-btn>
                                                </div>

                                                <div class="client-btn-container">

                                                    <v-btn color="red" class="select-service-btn" @click="deleteNote">
                                                        <p class="delete_text" style="color:#fff">Delete</p>
                                                    </v-btn>
                                                </div>
                                            </div>
                                        </div>
                                        <div style="height: 20vh" />
                                    </v-window-item>

                                    <v-window-item value="3" class="sub-tab">
                                        <div class="tab-container" style="padding-bottom: 1rem; ">
                                            <div v-if="payments.length > 0" class="payment-list-contianer"
                                                v-for="item in payments" :key="item.id" @click="() => {
                                                    SelectedId = item.sales_id; currentView = 'sale-details'
                                                }" style="cursor: pointer; ">
                                                <div class="d-flex ai-c  payment-date" style="column-gap: 0.6rem">
                                                    <div v-html="IBox1" />

                                                    <div class="ai-c  payment-date payment_date"
                                                        style="column-gap: 0.6rem;">
                                                        <h4 class="paymentDate ai-c" style="margin-top: 0;">
                                                            {{
                                                                moment(item.created_at.slice(0, 10)).format("D MMM YYYY")
                                                            }}
                                                        </h4>
                                                        <svg class="m-none" xmlns="http://www.w3.org/2000/svg" width="4"
                                                            height="4" viewBox="0 0 4 4" fill="none">
                                                            <circle cx="2" cy="2" r="2" fill="#566A7F" />
                                                        </svg>
                                                        <h4 class="paymentDate ai-c" style="margin-top: 0;">
                                                            {{ item.created_at.slice(11, 19) }}
                                                        </h4>
                                                    </div>
                                                </div>
                                                <div class="ai-c paid-container-main">
                                                    <div class="paid-container">
                                                        <p style="font-size: 0.8rem">PAID</p>
                                                    </div>
                                                    <h2 class="paymentAmount">${{ item.amount }}</h2>
                                                </div>
                                            </div>
                                            <div v-else class="payment-icon-container">
                                                <EmptyCard imgsrc="/_nuxt/assets/images/setting-icon.png"
                                                    text="No payments found" />
                                            </div>
                                        </div>
                                        <div style="height: 20vh" />
                                    </v-window-item>

                                    <v-window-item value="4" class="sub-tab">
                                        <div class="tab-container scroll__">
                                            <div class="">
                                                <div v-if="customer.membership.length > 0"
                                                    class="payment-list-contianer     membership-list-container"
                                                    v-for="item in customer.membership" :key="item.id">
                                                    <div class="membership-list-">
                                                        <MembershipCard :item="item" />
                                                    </div>
                                                </div>
                                            </div>
                                            <EmptyCard v-if="customer.membership.length == 0"
                                                imgsrc="/_nuxt/assets/images/setting-icon.png"
                                                text="No memberships found" />
                                        </div>
                                        <div style="height: 20vh" />
                                    </v-window-item>

                                    <v-window-item value="5" class="sub-tab">
                                        <div class="tab-container scroll__">
                                            <div v-if="customer.package.length > 0"
                                                class="payment-list-contianer membership-list-container"
                                                v-for="item in customer.package" :key="item.id">
                                                <div class="membership-list-">
                                                    <PackageCard :item="item" />
                                                </div>
                                            </div>
                                            <EmptyCard imgsrc="/_nuxt/assets/images/setting-icon.png"
                                                text="No packages found" v-if="customer.package.length == 0" />
                                        </div>
                                        <div style="height: 20vh" />
                                    </v-window-item>

                                    <v-window-item value="6" class="sub-tab">
                                        <div class="tab-container scroll__">
                                            <div v-if="customer.giftcard.length > 0"
                                                class="payment-list-contianer membership-list-container"
                                                v-for="item in customer.giftcard" :key="item.id">
                                                <div class="membership-list-">
                                                    <GiftCard :item="item" />
                                                </div>
                                            </div>
                                            <EmptyCard imgsrc="/_nuxt/assets/images/setting-icon.png"
                                                text="No gift cards found"
                                                v-if="customer.giftcard.length == 0 && customer.customGiftCard.length == 0" />
                                        </div>
                                        <div style="height: 20vh" />
                                    </v-window-item>
                                </v-window>
                            </div>

                            <div v-if="currentView === 'view-client'" class=" ph2"
                                style="overflow: scroll; height: 49vh">
                                <button :disabled="!isPermissionGrantHandler('view_appointment')"
                                    @click="handleListViewclick('1')" class="appointment-main">
                                    <h3 class="appointment-text">Appointments</h3>
                                    <v-icon class="appointment-icon" size="22">
                                        mdi-chevron-right</v-icon>
                                </button>
                                <button @click="handleListViewclick('2')"
                                    :disabled="!isPermissionGrantHandler('view_client_note')" class="appointment-main">
                                    <h3 class="appointment-text">Client Notes</h3>
                                    <v-icon class="appointment-icon" size="22">
                                        mdi-chevron-right</v-icon>
                                </button>
                                <button @click="handleListViewclick('4')"
                                    :disabled="!isPermissionGrantHandler('view_membership')" class="appointment-main">
                                    <h3 class="appointment-text">Memberships</h3>
                                    <v-icon class="appointment-icon" size="22">
                                        mdi-chevron-right</v-icon>
                                </button>
                                <button @click="handleListViewclick('3')"
                                    :disabled="!isPermissionGrantHandler('view_payment')" class="appointment-main">
                                    <h3 class="appointment-text">Payments</h3>
                                    <v-icon class="appointment-icon" size="22">
                                        mdi-chevron-right</v-icon>
                                </button>
                                <button @click="handleListViewclick('5')"
                                    :disabled="!isPermissionGrantHandler('view_package')" class="appointment-main">
                                    <h3 class="appointment-text">Packages</h3>
                                    <v-icon class="appointment-icon" size="22">
                                        mdi-chevron-right</v-icon>
                                </button>
                                <button @click="handleListViewclick('6')"
                                    :disabled="!isPermissionGrantHandler('view_gift_card')" class="appointment-main">
                                    <h3 class="appointment-text">Gift Cards</h3>
                                    <v-icon class="appointment-icon" size="22">
                                        mdi-chevron-right</v-icon>
                                </button>
                                <div style="height: 20vh" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </v-card>
        <!-- Sidebar for sale details -->
        <div v-if="currentView === 'sale-details'">
            <UnifiedInvoice @current-view-update="currentViewUpdate" :currentView="currentView" :saleId="SelectedId" />
        </div>
        <!-- Sidebar to edit appointment -->
        <template v-if="currentView == 'edit-appointment'">
            <EditAppointmentSidebar @update:sidebar-view="closeEdit" :appointment="appointmentDetails" />
        </template>
    </div>
</template>

<script setup>
import AppointmentCard from '@/components/reusable/quick-sale/appointment-card.vue'
import MembershipCard from '@/components/reusable/quick-sale/membership-card.vue'
import PackageCard from '@/components/reusable/quick-sale/package-card.vue'
import GiftCard from '@/components/reusable/quick-sale/gift-card.vue';
import EditAppointmentSidebar from '@/components/calendar/sidebar/edit-appointment.vue';
import UnifiedInvoice from '~/components/quick-sale/sidebar/unified-invoice.vue';
import { IBox1 } from '~/assets/svg/svgs';
import moment from "moment";
import _ from "lodash";
import EmptyCard from "./empty-card.vue"
import { useAuthStore } from '@/store/auth'
import { useToasterStore } from '~/store/toaster';
import { isMobileFun } from "@/utils/isMobile";

const props = defineProps({
    id: { type: String, required: true },
});

const emit = defineEmits(["resetClientId"]);

const { getCustomerById, updateUserNotes } = useCustomer();
const { getAppointmentDetails } = useAppointment();
const authStore = useAuthStore();
const toasterStore = useToasterStore();
const isMobile = isMobileFun();

const SelectedId = ref(null);  // State to store sale id to display the Unified Invoice sidebar (Sale Details)
const currentView = ref("view-client");  // Tracks different view state -> view-client (Main client information view), client-info (Details client information view), sale-details (Sale/payment details view), and edit-appointment (Appointment editing view)
const tab = ref("");  // Manages which content section is displayed in the client information view
const appointmentTab = ref('upcoming');  // Manages sub-tabs within the Appointments section
const isEditing = ref(false);  // Controls the editing state for client notes
const editedNote = ref("");  // Manages the content of client notes during editing
const customerLoading = ref(true);  // Handles loading state while fetching client data
const customer = ref();  // Stores main customer data fetched from API
const payments = ref([]);  // Stores payment records processed from customer sales data
const revenue = ref(0);  // Track total revenue from customer payments
const appointmentDetails = ref(null);  // Stores detailed appointment information
// Tracks counts of different appointment statuses
const apptStatus = ref({
    'confirm': 0,
    'finished': 0,
    'noShow': 0,
    'cancle': 0,
});
// Organizes appointments into upcoming and past categories
const appts = ref({
    upcoming: [],
    past: []
});

// Updates current view based on user interaction
const currentViewUpdate = () => {
    switch (currentView.value) {
        case "client-info":
            currentView.value = "view-client";
            break;
        default:
            currentView.value = "client-info";
    }
}

// Close edit appointment sidebar
const closeEdit = () => {
    currentView.value = 'client-info';
}

// Handle close sidebar button click
const handleArrowBtnClick = () => {
    if (currentView.value == "view-client") emit("resetClientId");
    else currentViewUpdate();
}

// Computed value for the url of edit client's information
const clientEditUrl = computed(() => `/client/edit-client/${customer?.value?.id}`);

// Handle navigation between different sections in the client detail view
const handleListViewclick = (params) => {
    tab.value = params;
    currentViewUpdate();
}

// Initiate the note creation process for a client
const startAddingNote = () => {
    isEditing.value = true;
    editedNote.value = "";
};

// Function to handle editing existing notes
const startEditing = () => {
    isEditing.value = true;
    editedNote.value = customer.value.notes;
};

// Function to handle input changes
const onNoteChange = () => {
    isEditing.value = true;
};

// Function to update notes
const updateNotes = async () => {
    const { status } = await updateUserNotes({
        customer_id: customer.value.id,
        notes: editedNote.value,
    });
    if (status) {
        customer.value.notes = editedNote.value;
        isEditing.value = false;
        toasterStore.success({ text: "Client notes were saved successfully" });
    } else {
        toasterStore.error({ text: "Something went wrong" });
    }
};

// Function to delete notes
const deleteNote = async () => {
    const { status } = await updateUserNotes({
        customer_id: customer.value.id,
        notes: "",
    });
    if (status) {
        customer.value.notes = "";
        editedNote.value = "";
        isEditing.value = false;
        toasterStore.success({ text: "Client note was deleted successfully" });
    } else {
        toasterStore.error({ text: "Something went wrong" });
    }
};

// Handles appointment selection and checks user permissions
const handleAppointmentSelect = async (appointment) => {
    // Fetch detailed appointment information
    const res = await getAppointmentDetails({
        appointment_id: appointment?.appointment_id
    });
    appointmentDetails.value = res.data;

    // Get staff name from first service or empty string if no services
    let staff = res.data.appointment_services.length > 0 ? res.data.appointment_services[0].staff.name : '';

    // Permission checks for viewing appointments
    // Check if staff is different and user has permission to view other appointments
    if (staff != authStore.user.name && !isPermissionGrantHandler("view_other_appointment")) {
        toasterStore.error({ text: "You don't have permission to view" });
        return;
    }
    // Check if staff is same and user has permission to view own appointments
    if (staff == authStore.user.name && !isPermissionGrantHandler("view_own_appointment")) {
        toasterStore.error({ text: "You don't have permission to view" });
        return;
    }
    currentView.value = 'edit-appointment';
}

onBeforeMount(async () => {
    customerLoading.value = true;
    const { data } = await getCustomerById(props.id);  // Fetch customer data by ID
    customerLoading.value = false;
    customer.value = data;

    // Initialize appointment status counters
    apptStatus.value = {
        'confirm': 0,
        'finished': 0,
        'noShow': 0,
        'cancle': 0
    };

    // Initialize appointments arrays
    appts.value = {
        upcoming: [],
        past: [],
    };

    // Initialize revenue and payments
    revenue.value = 0;
    payments.value = [];

    // Process customer appointments
    customer.value.appointments.forEach(e => {
        // Count appointments by status
        if (e.status == 1) {
            apptStatus.value.confirm += 1;
        } else if (e.status == 2) {
            apptStatus.value.finished += 1;
        } else if (e.status == 3) {
            apptStatus.value.noShow += 1;
        } else if (e.status == 4) {
            apptStatus.value.cancle += 1
        }

        // Categorize appointments as upcoming or past
        if (e.status == 1) {
            appts.value.upcoming.push(e);
        } else {
            if (e.status === 2) {
                appts.value.past.push(e);
            }
        }
    });

    // Calculate total revenue from sales payments
    customer.value.sales.forEach(e => {
        if (e.payments && e.payments.length > 0) {
            e.payments.forEach(pay => {
                revenue.value = revenue.value + parseFloat(pay.amount);
                payments.value.push(pay);
            })
        }
    });

    // Set initial tab based on user permissions
    tab.value = isPermissionGrantHandler('view_appointment') ? '1' : (isPermissionGrantHandler('view_client_note') ? '2' : '3');

    // Initialize note editing state
    editedNote.value = data.notes || "";
    isEditing.value = false;
    appointmentTab.value = "upcoming";
    customerLoading.value = false;
});
</script>

<style scoped src="../../pages/client/client.css" />
<style scoped>
.back-btn {
    font-size: 2.2rem;
    width: fit-content;
    margin: 0.5rem 1rem;
}

.info-container {
    width: 100%;
}

.flex-eq {
    flex: 1 !important;
}

.flex-end {
    display: flex;
    justify-content: flex-end;
    align-items: center;
}

.card-right {
    margin: 0 0 0 auto;
    width: 100vw;
    max-width: 400px;
}

.top-container {
    height: 100vh;
}

.membership-list-container {
    padding: 1rem;
    border-radius: .5rem;
    margin-top: 2rem;
    display: block !important;
    width: 100%;
    margin: 0 auto !important;
    box-shadow: none !important;
}

.no-appointments {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
    text-align: center;
    color: #b0b0b0;
}

.no-appointments p {
    font-size: 1.2rem;
    color: #666;
    margin-top: 1rem;
}

.scroll__ {
    padding-bottom: 0rem !important;
    padding: 1rem;
}

.sub-tab {
    height: 100vh;
    position: relative;
}

.client-btn-container {
    padding: 1rem 0;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.dlt-updtate-btn {
    display: flex;
    justify-content: flex-end;
    column-gap: 1rem;
}


.paid-container {
    color: #47C43C;
    padding: 0.2rem 0.5rem;
    border-radius: 1.5rem;
    background-color: #DDFCDA;
    width: 4rem;
}

.paid-container-main {
    display: grid;
    grid-template-columns: 2fr 2fr;
}

.paymentAmount {
    text-align: right;
}

.payment-list-contianer {
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    border-radius: .5rem;
    box-shadow: 0px 1px 4px 0px #00000040;
    margin-top: 1rem;
    display: grid;
    grid-template-columns: 4fr 2fr;
}

.payment-list-contianer h5 {
    font-size: 1.4rem;
}

.single-info h5 {
    font-size: 1.4rem;
}

.sidebar-card-main {
    border-radius: .6rem;
}

.payment-icon-container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
}

.payment_date {
    display: flex;
}

.back-overlay {
    position: fixed;
    height: 100vh;
    width: 100vw;
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.6);
    z-index: 1000;
}

@media (max-width: 950px) {
    .card-right {
        max-width: 100vw;
        border-radius: 0;
    }
}
</style>

<!-- Responsive Loader CSS -->
<style scoped>
.ph2 button {
    width: 100%;
}

.ph2 button:disabled {
    opacity: 0.6;
}

.ph2 button:disabled:hover {
    background-color: transparent;
}

.loader-big-container {
    height: 100vh;
    display: flex;
    flex-direction: column;
    position: relative;
}

.loader-header-box {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.avatar-loader {
    margin-top: .7rem;
    height: 4rem !important;
    width: 4rem !important;
}

.edit-loading {
    position: absolute;
    right: 1.5rem;
    top: 0;
}

.loader-links-box {
    margin-top: .7rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3.5rem
}

.loader-box {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.loader-tabs-container {
    align-self: center;
    gap: 1rem;
    width: 95%;
}
</style>

<!-- Responsive Client CSS -->
<style scoped>
:deep(.v-list-item__content) {
    width: 100% !important;
}

.links-box {
    display: none;
    align-items: center;
    gap: 2rem;
}

.client-avatar {
    min-width: 4rem;
    min-height: 4rem;
}

.client-info {
    width: calc(100% - 5rem);
}

.appointment-main {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 0.063rem solid #e2e2ea;
    padding: 1.2rem 0;
}

.appointment-main:last-child {
    border-bottom: none;
}

.appointment-text {
    color: #002478 !important;
    font-size: 1.3rem !important;
    font-weight: 500 !important;
}

.action-btn {
    background-color: #002478;
}

.appointment-icon {
    color: #566a7f;
}
</style>