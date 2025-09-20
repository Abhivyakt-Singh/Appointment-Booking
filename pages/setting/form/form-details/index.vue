<template>
  <div class="main">
    <MobileHeader title="" fromPage="/setting/resource" blank=" " />
    <Header fromPage="Setting" title="Form" toPage="/setting/form" centerPage="/setting/form" subtitle="Form Details"
      :isSubmitting="isSubmitting" :crossIcon="false" :headerBtnContain="false" :notificationUser="true" />
    <div class="card-container">
      <div class="" style="flex: 1 1 0%;">
        <div class="promocode ">
          <v-card style="height: 100%">
            <v-tabs v-model="tab">
              <v-tab value="one">Form Summary </v-tab>
              <v-tab value="two">Responses (2)</v-tab>
            </v-tabs>
            <v-window v-model="tab" style="height: 100%">
              <v-window-item value="one" class="position-relative fix-height--">
                <div class="table-container pt-4">
                  <div class="table-inner summary-table-inner">
                    <div class="form-summary">
                      <div class="left">
                        <h3 class="summary-text">Summary</h3>
                      </div>
                      <div class="right">
                        <div class="right-card">
                          <ul>
                            <li class="rightCardText">
                              Form Name :<span class="rightCardSpanText">New Client Form</span>
                            </li>
                            <li class="marginTop rightCardText">
                              Responses :<span class="rightCardSpanText" style="padding-left: 4.5rem">2</span>
                            </li>
                            <li class="marginTop rightCardText">
                              Status :<span class="rightCardSpanText light-green"
                                style="padding-left: 6.5rem">Active</span>
                            </li>
                            <li class="marginTop rightCardText">
                              Date Created :<span class="rightCardSpanText" style="padding-left: 3.5rem">14 August,
                                2023</span>
                            </li>
                            <li class="marginTop rightCardText">
                              Form Link :<span class="rightCardSpanText link-text"
                                style="padding-left: 5rem">https://ncforms.com/Form/01H84AQQRGNK96V8AF7ZHWNPCF</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div class="form-summary" style="column-gap: 3.6rem">
                      <div class="left">
                        <h3 class="summary-text">Form Settings</h3>
                      </div>
                      <div class="right">
                        <div class="right-card">
                          <ul style="
                              display: flex;
                              justify-content: space-between;
                              align-items: center;
                            ">
                            <li class="rightCardText">Form Requirements</li>
                            <li>
                              <v-icon icon="mdi-pencil" size="16" color="#002478" class="_icon" />
                            </li>
                          </ul>
                          <li class="MarginTop FormSettingText">
                            Form is required each time an appointment is booked.
                          </li>
                          <li class="MarginTop FormSettingText">
                            Form is required only for the following services:
                          </li>
                          <ul style="padding-left: 1.5rem; margin-top: 0.5rem">
                            <li class="rightCardText" style="margin-top: 0.5rem">
                              Haircut
                            </li>
                            <li class="rightCardText" style="margin-top: 0.5rem">
                              Haircolor
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </v-window-item>
              <v-window-item value="two" class="position-relative fix-height--">
                <v-card class="table-card">
                  <v-data-table :headers="headers" :items="items" :search="search" fixed-header>
                    <template v-slot:item.id="{ item }">
                      <div class="">
                        <p>New Client Form</p>
                      </div>
                    </template>
                    <template v-slot:item.Message="{ item }">
                      <div class="">
                        <p class="sentText">Laura W</p>
                      </div>
                    </template>
                    <template v-slot:item.Customers="{ item }">
                      <div class="d-flex ai">
                        <p class="response-text">16/08/2023</p>
                      </div>
                    </template>
                    <template v-slot:item.Status="{ item }">
                      <div class="">
                        <p>11:30 AM</p>
                      </div>
                    </template>
                    <template v-slot:item.Review="{ item }">
                      <div class="viewBtnsBox">
                        <h2 class="middle__name link-text">View Form</h2>
                        <img src="~/assets/images/form/formDetailsIcon.png" class="view-icon" />
                      </div>
                    </template>
                    <template v-slot:item.Statistics="{ item }">
                      <div class=" view-details">
                        <div v-html="IEye2" />
                        <p class="viewText">View</p>
                      </div>
                    </template>
                    <template v-slot:item.Actions="{ item }">
                      <div class=" view-details" v-html="IEye2" />
                    </template>
                    <template v-slot:no-data>
                      <div class="no-data-container">
                        <h3>No notification is available</h3>
                      </div>
                    </template>
                  </v-data-table>
                </v-card>
              </v-window-item>
            </v-window>
          </v-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import Header from "@/components/reusable/header.vue";
import { VDataTable } from "vuetify/labs/VDataTable";
import { IEye2 } from "~/assets/svg/svgs";

const tab = ref(null);

const headers = [
  { align: "start", key: "id", sortable: true, title: "Form Name" },
  { key: "Message", title: " Client Name" },
  { key: "Customers", title: "Date" },
  { key: "Status", title: "Time" },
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
];
</script>

<style scoped>
ul {
  list-style: none;
}

.table-inner {
  height: 60vh !important;
}

.summary-table-inner {
  border-top: 1px solid rgba(86, 106, 127, 0.6) !important;
}

.marginTop {
  margin-top: 1.56rem;
}

.MarginTop {
  margin-top: 1rem;
}

.working-table {
  padding-left: 0 !important;
}

.top-name {
  padding: 0 !important;
  padding-bottom: 1.5rem !important;
  border-top: none !important;
}

.middle-name {
  margin-top: 1.5rem !important;
  padding-bottom: 1.5rem !important;
}

.link-text {
  color: #1e75ff !important;
  font-weight: 400;
  text-decoration-line: underline !important;
  cursor: pointer;
}

.sentText {
  margin-left: 2rem;
}

:deep(.v-data-table-footer) {
  display: none !important;
}

.viewBtnsBox {
  display: flex;
  align-items: center;
  column-gap: 0.5rem;
}

.view-icon {
  width: 1.2rem;
  height: 1.2rem;
  cursor: pointer;
}
</style>
<style scoped src="../../../client/client.css" />
<style scoped src="../../../new-appointment.css" />
<style scoped src="../../../appointment/appointment.css" />
<style scoped src="../../gallery/gallery.css" />
<style scoped src="../../../staff/staff.css" />
<style scoped src="../form.css" />
<style scoped src="../../../../assets/css/style.css" />
<style scoped src="../../promo-code/promo-code.css" />