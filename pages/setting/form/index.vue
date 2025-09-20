<template>
  <div class="main">
    <MobileHeader title="" fromPage="/setting/resource" blank=" " />
    <Header fromPage="Setting" title="Form" toPage="/setting" :isSubmitting="isSubmitting" :crossIcon="false"
      :headerBtnContain="false" :notificationUser="true" />
    <div class="appointment-container">
      <div style="flex: 1">
        <div class="appointment form-card">
          <v-card style="height: 100%">
            <v-tabs v-model="tab">
              <v-tab value="one">Forms list </v-tab>
              <v-tab value="two">Settings</v-tab>
            </v-tabs>
            <v-window v-model="tab" style="height: 100%">
              <v-window-item value="one" class="position-relative fix-height--">
                <div class="flex">
                  <div class="search-container my-4 mx-16 pl-2">
                    <input placeholder="Search Service" type="search" />
                    <v-icon icon="mdi-magnify" size="20" class="search-icon" />
                  </div>
                </div>
                <v-card class="table-card">
                  <v-data-table :headers="headers" :items="items" :search="search" fixed-header>
                    <template v-slot:item.id="{ item }">
                      <div>
                        <p>New Client Form</p>
                      </div>
                    </template>
                    <template v-slot:item.Message="{ item }">
                      <div>
                        <p class="sentText">Required</p>
                      </div>
                    </template>
                    <template v-slot:item.Customers="{ item }">
                      <div class="d-flex ai">
                        <p class="response-text">0</p>
                      </div>
                    </template>
                    <template v-slot:item.Status="{ item }">
                      <div class="">
                        <p>16/08/2023</p>
                      </div>
                    </template>
                    <template v-slot:item.Review="{ item }">
                      <div class="item_ item_flex cursor-pointer" @click="handleCurrentView('uploadImg')">
                        <div v-html="IGear" />
                        <div style="cursor: pointer" v-html="IEye" />
                      </div>
                    </template>
                    <template v-slot:item.Statistics="{ item }">
                      <div class=" view-details">
                        <div v-html="IEye2" />
                        <p class="viewText">View</p>
                      </div>
                    </template>
                    <template v-slot:item.Actions="{ item }">
                      <div class=" view-details" @click="sidePopUpHandler" v-html="IEye2" />
                    </template>
                    <template v-slot:no-data>
                      <div class="no-data-container">
                        <h3>No notification is available</h3>
                      </div>
                    </template>
                  </v-data-table>
                  <NuxtLink to="/setting/form/add-forms">
                    <v-btn class="fab-icon" color="#002478" icon="mdi-plus" />
                  </NuxtLink>
                </v-card>
              </v-window-item>
              <v-window-item value="two" class="position-relative fix-height--">
                <div class="table-container pt-4 working-table">
                  <div class="table-inner">
                    <h2 class="working-header-text">
                      Required Form Notification
                    </h2>
                    <p class="working-SubText">
                      When an appointment is scheduled, automatically check for required forms. If one or more forms are required, send
                      notifications to client by:
                    </p>
                    <div style="display: flex; column-gap: 6rem">
                      <div class="select-email">
                        <CheckBox />
                        <p class="email-text">Email</p>
                      </div>
                      <div class="select-email">
                        <CheckBox />
                        <p class="email-text">Text</p>
                      </div>
                    </div>
                    <NuxtLink to="/setting/form/form-details">
                      <div class="settings-save">
                        <p class="settings-saveText">Save</p>
                      </div>
                    </NuxtLink>
                  </div>
                </div>
              </v-window-item>
            </v-window>
          </v-card>
        </div>
        <FormSettingModal @current-view-update="currentViewHandle" />
      </div>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import Header from "../../../components/reusable/header.vue"
import FormSettingModal from "../../../components/form/FormSettingModal.vue";
import CheckBox from "../../../components/reusable/checkBox.vue";
import { VDataTable } from "vuetify/labs/VDataTable";
import { IGear, IEye, IEye2 } from "~/assets/svg/svgs";

const tab = ref(null);

const headers = [
  { align: "start", key: "id", sortable: true, title: "Form Name" },
  { key: "Message", title: " Status" },
  { key: "Customers", title: "Response" },
  { key: "Status", title: "Date" },
  { key: "Review", title: "" },
  { key: "Statistics", title: "Statistics" },
  { key: "Actions", title: "Actions" },
];

const items = [
  {
    deliveryDate: 'New Client Form',
    message: 'Message Title',
    Customers: 'Devid',
    status: 'sent',
    review: 'fbhdfh',
    statistics: 'view',
    actions: '',
  },
  {
    deliveryDate: 'Hair Salon Consent Form',
    message: 'Appointment confirmed',
    Customers: 'Devid',
    status: 'pending',
    statistics: 'view',
    actions: '',
  },
  {
    deliveryDate: 'Hair Salon Consent Form',
    message: 'Appointment confirmed',
    Customers: 'Devid',
    status: 'pending',
    statistics: 'view',
    actions: '',
  },
];
</script>

<script>
import { useCalendar } from "~/store/calendar";
export default {
  data() {
    return {
      calendarStore: useCalendar(),
    };
  },
  methods: {
    handleCurrentView(params) {
      if (params === "uploadImg") {
        this.calendarStore.showUploadImg = !this.calendarStore.showUploadImg;
      }
      this.$emit("currentView", params);
    },
  },
};
</script>

<style scoped>
.form-card {
  height: 87vh !important;
}

:deep(.v-table__wrapper) {
  height: 73vh !important;
}

.sentText {
  color: var(--green);
  font-weight: bold;
  margin-left: 0.5rem;
}

.response-text {
  margin-left: 3rem;
}

:deep(.v-data-table-footer) {
  display: none;
}

:deep(.v-card--variant-elevated) {
  box-shadow: none;
  border-radius: 1rem;
}

.card-container {
  max-width: 100rem;
}
</style>
<style scoped src="../../new-appointment.css" />
<style scoped src="../../appointment/appointment.css" />
<style scoped src="../gallery/gallery.css" />
<style scoped src="../../staff/staff.css" />
<style scoped src="./form.css" />
<style scoped src="../../../assets/css/style.css" />
<style scoped src="../promo-code/promo-code.css" />