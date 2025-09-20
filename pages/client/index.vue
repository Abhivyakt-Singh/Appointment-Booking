<template>
  <div class="main">
    <div>
      <!-- Calendar Header for desktop (Calendar header is not for mobile, it is for desktop) -->
      <CalendarHeader v-if="!isMobile" />
      <div class="card-container res-container">
        <!-- Left side card: Clients List (Desktop) -->
        <v-card class="card-left">
          <template v-slot:title>
            <div class="card-title-text">
              Clients
              <div class="-round-indicator">
                <!-- Number of clients -->
                <span class="-round-indicator-text">{{ allCustomers?.length }}</span>
              </div>
            </div>
          </template>

          <!-- Search bar for client search -->
          <v-card-text>
            <div class="search-container">
              <input placeholder="Search..." type="search" v-model="searchTerm" />
              <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
            </div>
          </v-card-text>

          <!-- Message when no client was found for given search -->
          <EmptyCard v-if="isEmpty" text="No results found" />

          <!-- Loading Skeleton while fetching clients -->
          <div v-if="!customers && !customer" class="loader-container">
            <div class="ph-1" style="width: 100%;">
              <div v-for="n in 12" :key="n" class="skeleton skeleton-text skeleton-text__body" />
            </div>
          </div>

          <!-- Clients List -->
          <div class="left-card-container">
            <div class="client-list-container">
              <div v-for="(data, index) in customers" :key="data.id" class="clinet-by-alphabet-container">

                <!-- Client's first letter (Cleints list is geouped by name, there first letter is this) -->
                <h4 class="client-letter">{{ index }}</h4>

                <!-- Clients list for that letter (index) -->
                <v-list-item :class="customer?.id === item?.id && !isMobile && 'left-list-selected'"
                  class="client-list-item" v-ripple v-for="item in data" :key="item.id">
                  <div class="client-list divider" @click="clientStore.clientId = item.id; customerDetail(item?.id)">
                    <div class="client-avat-box">
                      <!-- Client avatar (image or first letter) -->
                      <div class="client-avatar">
                        <img v-if="item.image" class="avatar-img " :src="item.image" alt="Image"
                          style="min-height: 4rem; min-width: 4rem;" />
                        <h1 class="capitalize-first " v-else>{{ item.fname.at() }}</h1>
                      </div>
                      <!-- Client name and email -->
                      <div class="client-info">
                        <h3 class="client-name capitalize-first">{{ truncateSentence(item.name, 10) }}
                          <span v-if="item.isGuest == '1'">(G)</span>
                        </h3>
                        <p class="client-email" v-if="isPermissionGrantHandler('view_contact_details')">{{ item.email }}
                        </p>
                      </div>
                    </div>
                  </div>
                </v-list-item>
              </div>

              <!-- Display message if no clients are found -->
              <div v-if="allCustomers && allCustomers.length === 0" class="clinet-by-alphabet-container">
                <div class="client-list-item">
                  <p class="client-info">No Customer Found</p>
                </div>
              </div>
            </div>

            <!-- Button to add new client/customer -->
            <NuxtLink to="/client/add-client" v-if="isPermissionGrantHandler('add_customer')">
              <v-btn class="fab-icon fab-icon-round" color="#002478" icon="mdi-plus" />
            </NuxtLink>
          </div>
        </v-card>

        <!-- Client's list and detail view for mobile only (only name includes Mobile, but it is for both mobile and desktop, but here it is used for mobile only) -->
        <ClientMobileDetail v-if="isMobile && clientStore.clientId" :id="clientStore.clientId"
          @resetClientId="clientStore.clientId = null; currentView = 'client'" />

        <!-- Right side card: Client detail view (Desktop) -->
        <v-card v-if="!isMobile" class="card-right">
          <!-- Loading Skeleton while fetching client details -->
          <div v-if="customerLoading || !customers && !customer">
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

          <div v-else class="card-main" style="overflow:hidden">
            <div class="top-container" v-if="customer">
              <!-- Edit client button -->
              <NuxtLink class="edit-btn client-edit-btn" :to="clientEditUrl"
                v-if="isPermissionGrantHandler('edit_customer')">
                <v-btn class="client-edit">
                  <v-icon icon="mdi-pencil" size="22" color="#002478" />
                </v-btn>
              </NuxtLink>

              <div class="info-container">
                <div class="info-centered" style="display:flex">
                  <div v-if="currentView === 'view-client' || !isMobile">
                    <div class="client-info-container">
                      <!-- Client Avatar (image or first letter of name) -->
                      <div class="avatar-container">
                        <img v-if="customer.image" class="avatar-img apply-border" :src="customer.image" alt="Image" />
                        <h1 class="capitalize-first apply-border client-avatar" v-else>{{ customer.fname.at() }}</h1>
                      </div>
                      <!-- Client name -->
                      <h5 class="client-name capitalize-first">{{ customer.name }}</h5>
                    </div>

                    <!-- Action buttons (Call, Text, Email) if has permission to view contact details -->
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

                    <!-- Client Info Card (Appointments, No shaows, Cancellations, Total Revenue, Last Visit Date, and Joined Date) -->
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
                          <h5>
                            {{ customer.last_visit ? moment(customer.last_visit.slice(0, 10)).format('D MMM YYYY') :
                              '---' }}
                          </h5>
                        </div>
                        <div class="single-info">
                          <span> Joined </span>
                          <h5>{{ moment(customer.created_at.slice(0, 10)).format('D MMM YYYY') }}</h5>
                        </div>
                      </div>
                    </v-card>
                  </div>

                  <div v-if="currentView === 'client-info' || !isMobile" class="info-card-" :class="'ph2'"
                    style="height: auto; overflow: hidden;flex: 1; display: flex; flex-direction: column; width: 100%;">
                    <v-tabs v-model="tab" color="#002478" align-tabs="center">
                      <v-tab class="tab-container" value="1" :disabled="!isPermissionGrantHandler('view_appointment')">
                        <span class="tab-text"> Appointments </span>
                      </v-tab>
                      <v-tab class="tab-container" value="2" :disabled="!isPermissionGrantHandler('view_client_note')">
                        <span class="tab-text"> Client Notes </span>
                      </v-tab>
                      <v-tab class="tab-container" value="3" :disabled="!isPermissionGrantHandler('view_payment')">
                        <span class="tab-text"> Payments </span>
                      </v-tab>
                      <v-tab class="tab-container" value="4" :disabled="!isPermissionGrantHandler('view_membership')">
                        <span class="tab-text">Memberships</span>
                      </v-tab>
                      <v-tab class="tab-container" value="5" :disabled="!isPermissionGrantHandler('view_package')">
                        <span class="tab-text"> Packages </span>
                      </v-tab>
                      <v-tab class="tab-container" value="6" :disabled="!isPermissionGrantHandler('view_gift_card')">
                        <span class="tab-text"> Gift Cards </span>
                      </v-tab>
                    </v-tabs>
                    <v-window v-model="tab" style="flex: 1; overflow: scroll;">

                      <v-window-item value="1" class="sub-tab">
                        <!-- Tabs for Upcoming and Past appointments -->
                        <v-tabs v-model="appointmentTab" color="#002478" align-tabs="center">
                          <v-tab value="upcoming" class="tab-container">Upcoming ({{ appts.upcoming.length }})</v-tab>
                          <v-tab value="past" class="tab-container">Past ({{ appts.past.length }})</v-tab>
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
                                <div class="sidebar-card-main mt-2" v-for="item in appts.upcoming" :key="item.id">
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
                                <div class="sidebar-card-main mt-2" v-for="item in appts.past" :key="item.id">
                                  <AppointmentCard :appointment="item"
                                    :handleAppointmentSelect="handleAppointmentSelect" />
                                </div>
                              </div>
                            </div>
                          </v-window-item>
                        </v-window>
                      </v-window-item>

                      <v-window-item value="2" class="sub-tab">
                        <div class="tab-container">
                          <!-- If no notes exist, show Add Client Notes button -->
                          <div v-if="!customer.notes && !isEditing" class="client-btn-container">
                            <v-btn color="#002478" class="select-service-btn" @click="startAddingNote">
                              <p class="delete_text" style="color:#fff">Add Client Notes</p>
                            </v-btn>
                          </div>

                          <!-- Textarea: Show existing notes (if any) or allow adding new ones -->
                          <v-textarea v-if="isEditing || customer.notes" label="Write your note here..."
                            variant="outlined" v-model="editedNote" auto-grow class="msg-box"
                            @input="onNoteChange"></v-textarea>

                          <!-- Buttons: Show Edit if not editing, otherwise show Update and Delete -->
                          <div class="client-btn-container" v-if="customer.notes && !isEditing">
                            <!-- Show Edit button when note exists and not in edit mode -->
                            <v-btn color="#002478" class="select-service-btn" @click="startEditing">
                              <p class="delete_text" style="color:#fff">Edit</p>
                            </v-btn>
                          </div>

                          <!-- Save button when adding note -->
                          <div class="client-btn-container" v-if="!customer.notes && isEditing">
                            <!-- Show save button when note not exists and in edit mode -->
                            <v-btn color="#002478" class="select-service-btn" @click="updateNotes">
                              <p class="delete_text" style="color:#fff">Save</p>
                            </v-btn>
                          </div>

                          <!-- Buttons for Update and Delete when editing -->
                          <div class="dlt-updtate-btn" v-if="isEditing && customer.notes">
                            <div class="client-btn-container">
                              <v-btn color="#002478" class="select-service-btn" @click="updateNotes">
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
                      </v-window-item>
                      <v-window-item value="3" class="sub-tab">
                        <div class="tab-container" style="padding-bottom: 2rem;">
                          <div v-if="payments.length > 0" class="payment-list-contianer" v-for="item in payments"
                            :key="item.id" @click="() => {
                              SelectedId = item.sales_id; currentView = 'sale-details'
                            }" style="cursor: pointer;">
                            <div class="d-flex ai-c col-g1 payment-date">
                              <div v-html="IBox1" />
                              <div class="ai-c col-g1 payment-date payment_date">
                                <h4 class="paymentDate ai-c" style="margin-top: 0;">
                                  {{ moment(item.created_at.slice(0, 10)).format('D MMMM YYYY') }}
                                </h4>
                                <svg class="m-none" xmlns="http://www.w3.org/2000/svg" width="4" height="4"
                                  viewBox="0 0 4 4" fill="none">
                                  <circle cx="2" cy="2" r="2" fill="#566A7F" />
                                </svg>
                                <h4 class="paymentDate ai-c" style="margin-top: 0;">
                                  {{ item.created_at.slice(11, 19) }}
                                </h4>
                              </div>
                            </div>
                            <div class="ai-c col-g2 mcol-g paid-container-main">
                              <div class="paid-container">
                                <p>
                                  PAID
                                </p>
                              </div>
                              <h2 class="paymentAmount">
                                ${{ item.amount }}
                              </h2>
                            </div>
                          </div>
                          <div v-else class="payment-icon-container">
                            <EmptyCard imgsrc="/_nuxt/assets/images/setting-icon.png" text="No payments found" />
                          </div>
                        </div>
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
                            imgsrc="/_nuxt/assets/images/setting-icon.png" text="No memberships found" />
                        </div>
                      </v-window-item>
                      <v-window-item value="5" class="sub-tab">
                        <div class="tab-container scroll__">
                          <div v-if="customer.package.length > 0"
                            class="payment-list-contianer membership-list-container" v-for="item in customer.package"
                            :key="item.id">
                            <div class="membership-list-">
                              <PackageCard :item="item" />
                            </div>
                          </div>
                          <EmptyCard imgsrc="/_nuxt/assets/images/setting-icon.png" text="No packages found"
                            v-if="customer.package.length == 0" />
                        </div>
                      </v-window-item>
                      <v-window-item value="6" class="sub-tab">
                        <div class="tab-container scroll__">
                          <div v-if="customer.giftcard.length > 0"
                            class="payment-list-contianer membership-list-container" v-for="item in customer.giftcard"
                            :key="item.id">
                            <div class="membership-list-">
                              <GiftCard :item="item" />
                            </div>
                          </div>
                          <EmptyCard imgsrc="/_nuxt/assets/images/setting-icon.png" text="No gift cards found"
                            v-if="customer.giftcard.length == 0 && customer.customGiftCard.length == 0" />
                        </div>
                      </v-window-item>
                    </v-window>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </v-card>
      </div>
    </div>
    <div v-if="currentView === 'client'">
      <BottomNavigation />
    </div>

    <div v-if="currentView === 'sale-details'">
      <div class="back-overlay" @click="currentView = 'client'" />
      <UnifiedInvoice @current-view-update="handleCurrentView" :currentView="currentView" :saleId="SelectedId" />
    </div>
  </div>
  <template v-if="currentView == 'edit-appointment'">
    <EditAppointmentSidebar @update:sidebar-view="closeEdit" :appointment="appointmentDetails" />
  </template>
</template>

<script setup>
import ClientMobileDetail from '~/components/reusable/ClientMobileDetail.vue';
import EditAppointmentSidebar from '@/components/calendar/sidebar/edit-appointment.vue';
import CalendarHeader from '@/components/calendar-header'
import AppointmentCard from '@/components/reusable/quick-sale/appointment-card.vue'
import MembershipCard from '@/components/reusable/quick-sale/membership-card.vue'
import PackageCard from '@/components/reusable/quick-sale/package-card.vue'
import GiftCard from '@/components/reusable/quick-sale/gift-card.vue'
import EmptyCard from "../../components/reusable/empty-card.vue"
import UnifiedInvoice from '~/components/quick-sale/sidebar/unified-invoice.vue';
import { IBox1 } from '~/assets/svg/svgs';
import moment from "moment";
import _ from "lodash";
import { useClientStore } from "@/store/client"
import { useAuthStore } from '@/store/auth'
import { truncateSentence } from '../../composables/useTruncate'
import { isMobileFun } from "@/utils/isMobile"
import { useToasterStore } from '~/store/toaster';
import { useLocationStore } from "@/store/location";

useHead({ title: "Client" });

const { getAppointmentDetails } = useAppointment();
const { getCustomerList, getCustomerById } = useCustomer();
const authStore = useAuthStore();
const clientStore = useClientStore()
const { updateUserNotes } = useCustomer();
const isMobile = isMobileFun()
// const { getLocations } = useLocation();
const toasterStore = useToasterStore();
const locationStore = useLocationStore();

const SelectedId = ref(null);  // Tracks the selected sale ID when viewing invoice details in the unified invoice component
const businessState = ref('');  // Stores business configuration including currency from localStorage, used for displaying payment amounts
const customers = ref(null);  // Holds the grouped list of customers by first letter of their name, used for displaying the client list in alphabetical order
const allCustomers = ref(null);  // Stores the complete unfiltered list of customers, used as source data for search functionality
const customerLoading = ref(false);  // Boolean flag to show loading state while fetching customer details
const customer = ref(null);  // Stores the currently selected customer's complete details
const appointmentDetails = ref(null);  // Holds details of a selected appointment when editing
const tab = ref(null);  // Controls which tab is active in the client details view (Appointments, Notes, Payments etc.)
const searchTerm = ref("");  // Stores the search input value, triggers filtering of customers list
const currentView = ref("client");  // Controls which view is displayed (client list, client details, edit appointment etc.)
const isEditing = ref(false);  // Boolean flag to track if user is editing client notes
const editedNote = ref("");  // Holds the note being added or edited
const appointmentTab = ref('upcoming');  // Controls which appointments tab is active (upcoming/past)
const isEmpty = ref(false);  // Boolean flag to show empty state when search results have no matches
// Tracks counts of different appointment statuses (confirmed, finished, no-show, cancelled)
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
const payments = ref([]);  // Stores list of customer's payment history
const revenue = ref(0);  // Tracks total revenue from customer's payments
let pageLoaded = false;  // Boolean flag to handle initial page load state for view transitions

watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length > 0) {
      let keyword = searchTerm.value.toLowerCase();

      // Filter customers based on name and email
      const filteredCustomers = allCustomers.value.filter(({ name, email }) =>
        name.toLowerCase().startsWith(keyword) ||
        email.toLowerCase().startsWith(keyword)
      );

      if (filteredCustomers.length) {
        // Group the filtered customers and set `isEmpty` to false
        customers.value = _.groupBy(filteredCustomers, (item) =>
          item.name.charAt(0).toUpperCase()
        );
        isEmpty.value = false; // Results found, no empty state
        // customerDetail(filteredCustomers[0].id); // Optional: display first customer details
      } else {
        // If no matches found, set customers to an empty object
        customers.value = {};
        isEmpty.value = true; // Display empty state
      }
    } else {
      // Reset to show all customers grouped by first letter
      customers.value = _.groupBy(allCustomers.value, (item) =>
        item.name.charAt(0).toUpperCase()
      );
      isEmpty.value = false; // Display all customers, so no empty state

      if (!isMobile) {
        // Only fetch customer details on non-mobile views
        customerDetail(allCustomers.value[0].id);
      }
    }
  }
);

// Close edit appointment sidebar
const closeEdit = () => {
  currentView.value = 'client';
};

// Updates current view based on user interaction
const currentViewUpdate = () => {
  if (currentView.value == "view-client") {
    currentView.value = "client";
  } else if (currentView.value == "client-info") {
    currentView.value = "view-client";
  } else {
    if (!pageLoaded) {
      // This block runs only when the page initially loads
      currentView.value = "client"; // Set the default view to "Client"
      pageLoaded = true; // Update the flag to indicate that the page has loaded
    } else {
      currentView.value = "view-client"; // Handle other cases as before
    }
  }
}

const handleCurrentView = (view) => {
  if (view = 'calender') {
    currentView.value = 'client'
  }
}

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

// Function to handle adding new notes
const startAddingNote = () => {
  isEditing.value = true;
  editedNote.value = ""; // Clear for new note entry
};

// Function to handle editing existing notes
const startEditing = () => {
  isEditing.value = true;
  editedNote.value = customer.value.notes; // Set the existing note for editing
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
    customer.value.notes = ""; // Clear the note
    editedNote.value = ""; // Reset the edited note
    isEditing.value = false; // Exit editing mode
    toasterStore.success({ text: "Client note was deleted successfully" });
  } else {
    toasterStore.error({ text: "Something went wrong" });
  }
};

// Fetch customer details
const customerDetail = async (id) => {
  // Check if on mobile and client ID exists - handle mobile view transition
  if (clientStore.clientId && isMobile.value) {
    currentView.value = "view-client";
    return;
  };
  customerLoading.value = true;  // Set loading state
  // Fetch customer data
  const { data } = await getCustomerById(id);
  customerLoading.value = false;
  customer.value = data;

  // Reset appointment status
  apptStatus.value = {
    'confirm': 0,
    'finished': 0,
    'noShow': 0,
    'cancle': 0,
  };

  // Reset appointments arrays for upcoming and past
  appts.value = {
    upcoming: [],
    past: []
  };

  // Reset financial trackers
  revenue.value = 0;
  payments.value = [];

  // Process all appointments for the customer
  customer.value.appointments.forEach(e => {
    if (e.status == 1) {
      apptStatus.value.confirm += 1;
    } else if (e.status == 2) {
      apptStatus.value.finished += 1;
    } else if (e.status == 3) {
      apptStatus.value.noShow += 1;
    }
    else if (e.status == 4) {
      apptStatus.value.cancle += 1;
    }

    // Organize appointments into upcoming and past
    if (e.status == 1) {
      appts.value.upcoming.push(e);
    } else if (e.status === 2) {
      // Only include appointments with status 2 (finished) or 3 (noShow) in the past appointments
      appts.value.past.push(e);
    }
  });

  // Calculate total revenue from all sales payments
  customer.value.sales.forEach(e => {
    if (e.payments && e.payments.length > 0) {
      e.payments.forEach(pay => {
        revenue.value = revenue.value + parseFloat(pay.amount);
        payments.value.push(pay);
      });
    }
  });

  // Set active tab based on user permissions
  tab.value = isPermissionGrantHandler('view_appointment') ? '1' : (isPermissionGrantHandler('view_client_note') ? '2' : '3');

  currentViewUpdate();  // Update view state

  // Initialize note editing state
  editedNote.value = data.notes || "";
  isEditing.value = false;

  appointmentTab.value = 'upcoming'; // Reset to 'upcoming' when customer changes
};

const clientEditUrl = computed(
  () => `/client/edit-client/${customer.value.id}`
);

// Handle route navigation away from client page
onBeforeRouteLeave((to, from, next) => {
  // Allow direct navigation to client edit page
  if (to.name === "client-edit-client-id") {
    return next()
  }

  // Handle mobile view state transitions
  if (currentView.value === "view-client") {
    currentView.value = "client";
    return false;
  }

  // Reset client store state before leaving
  clientStore.clientId = null;
  return next();
});

// Initialize page data when component mounts
onBeforeMount(async () => {
  // Fetch initial data: customer list and locations
  let { data } = await getCustomerList();

  // Process customer data
  let updateDate = [];
  data.forEach(e => {
    updateDate.push(e);
  });

  // Group customers by first letter of name
  customers.value = _.groupBy(updateDate, (item) =>
    item.name.charAt(0).toUpperCase()
  );

  // Store full customer list for search functionality
  allCustomers.value = updateDate;

  // Load initial customer details if customers exist
  if (updateDate && updateDate.length > 0) {
    customerDetail(clientStore.clientId || updateDate[0].id);
  }
  if (clientStore.clientState) {
    customerDetail(clientStore.clientState)
  }

  // Get business currency from localStorage
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
});
</script>

<style scoped src="./client.css" />
<style scoped>
.membership-list-container {
  padding: 1rem;
  border-radius: .5rem;
  margin-top: 2rem;
  display: block !important;
  width: 60rem;
  margin: 0 auto !important;
  box-shadow: none !important;
}

.up-text {
  font-size: 1.2rem;
  font-size: 400;
  color: #004cff;
}

.new-appointment {
  text-align: center;
  align-items: center;
}

.new-appointment-btn {
  background: red !important;
  width: 2.25rem !important;
  height: 2.25rem !important;
  background: transparent !important;
  border: 1px solid #002478;
  color: #002478 !important;
  margin-right: 10px;
  box-shadow: none !important;
}

.new-appointment-text {
  color: #002478 !important;
  font-size: 1rem !important;
  font-weight: 500 !important;
  text-align: center !important;
  margin: 0 auto !important;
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


.subTab-value-text {
  color: #566a7f !important;
  font-size: 1.125rem !important;
}

.fab-icon-round {
  border-radius: 50% !important;
}

.scroll__ {
  padding-bottom: 0rem !important;
  padding: 1rem;
}

.sub-tab {
  height: 100vh;
  position: relative;
}

.sub-tab-children {
  position: absolute;
  left: 40%;
  top: 10%;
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
  padding: 0.5rem 2rem;
  border-radius: 1.5rem;
  background-color: #DDFCDA;
  width: 7rem;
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
  margin-top: 2rem;
  display: grid;
  grid-template-columns: 4fr 2fr;
}

.payment-list-contianer h5 {
  font-size: 1.4rem;
}

.tab-title-text {
  color: #566A7F99;
  font-size: 1.4rem !important;
  font-weight: 500;
}

.single-info h5 {
  font-size: 1.4rem;
}

.sidebar-card-main {
  border-radius: .6rem;
}

.client-list-item:hover {
  background-color: #eef3ff;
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
  content: "";
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 109;
}

.side-bar-container {
  width: 40rem !important;
}

@media (max-width:950px) {
  .side-bar-container {
    width: 35rem !important;
  }

  .scrolled-res {
    overflow: scroll;
    padding-bottom: 3rem
  }

  .scroll__ {
    padding: 1rem 0;
    padding-bottom: 5rem !important;
  }

  .payment-date {
    column-gap: 0.5rem;
  }

  .payment_date {
    display: block !important;
  }

  .mcol-g {
    column-gap: 1rem;
  }

  .card-main {
    height: 100vh;
    background: var(--card-background-color);
    border-radius: 0 !important;
  }

  .paymentDate {
    font-size: 1rem;
  }

  .m-none {
    display: none;
  }

  .card-container {
    height: 100vh !important;
  }
}

@media (max-width:600px) {
  .side-bar-container {
    width: 100% !important;
  }
}
</style>
<style scoped>
.loader-big-container {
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

@media (max-width:950px) {
  .avatar-loader {
    height: 3rem !important;
    width: 3rem !important;
  }
}
</style>
<style scoped>
.client-avat-box {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

:deep(.v-list-item__content) {
  width: 100% !important;
}

.client-list {
  display: flex;
  align-items: center;
  justify-content: space-between !important;
  width: 100%;
}

.links-box {
  display: none;
  align-items: center;
  gap: 2rem;
}

.client-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  text-decoration: none !important;
  color: black;
  font-size: .8rem;
  text-transform: capitalize;
}

.client-link.disabled {
  opacity: .6;
  pointer-events: none;
}

.client-link-icon {
  min-width: 2.5rem;
  min-height: 2.5rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background-color: #cddcff;
}

.client-avatar {
  min-width: 4rem;
  min-height: 4rem;
}

.client-info {
  width: calc(100% - 5rem);
}

@media (max-width:1090px) and (min-width:950px) {
  .res-container {
    width: 98% !important;
  }

  .res-container .card-right {
    flex: 2.5;
  }

  .res-container .card-right .v-window {
    width: 98% !important;
  }
}

@media (max-width:950px) {
  .client-avat-box {
    width: 55%;
  }

  .links-box {
    display: flex;
  }
}
</style>