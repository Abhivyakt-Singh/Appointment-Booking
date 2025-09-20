<template>
  <div class="main bg-color">
    <MobileHeader title="Staff Commission" fromPage="/setting/payroll" toPage="/setting/payroll" />
    <NewHeader fromPage="Setting" title="Payroll" subtitle="Staff Commission" toPage="/setting"
      toCenterPage="/setting/payroll" rightArrow="true" />
    <div class="card-container">
      <div style="flex:1">
        <div class="promocode position-relative mt-4 card-bg-color">
          <NuxtLink to="/setting/payroll/add-commission-profile">
            <v-btn class="fab-icon visible-desktop desktop-hide" color="#002478" icon="mdi-plus"></v-btn>
            <v-btn class="fab-icon desktop-hide" color="#002478" icon="mdi-plus">
              <v-icon icon="mdi-plus"></v-icon></v-btn>
          </NuxtLink>
          <v-table style="background-color: var(--card-background-color) !important">
            <thead>
              <tr>
                <th class="text-center blue-font font-weight-bold">Staff Name</th>
                <th class="text-center blue-font font-weight-bold">Commission Profile</th>
                <th class="text-center blue-font font-weight-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in items" :key="item.id">
                <td class="text-center">
                  <div class="d-flex align-center justify-name">
                    <img src="~/assets/images/setting-user.jpg" alt="" width="36" class="margin-name rounded-circle" />
                    {{ item.staff }}
                  </div>
                </td>
                <td class="text-center">{{ item.name }}</td>
                <td class="text-center">
                  <v-btn class="border-btn" @click="visible = !visible">Assign Commission</v-btn>
                </td>
              </tr>
            </tbody>
          </v-table>
        </div>
      </div>
    </div>

    <div class="side-bar-container service-sidebar" v-if="visible">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="visible = false" />
          <p class="card-title-text">Assign Commission</p>
          <p />
        </div>
        <div class="sidebar-card-content">
          <div class="sidebar-card-main">
            <v-select class="details-input mt-15" density="comfortable" label="Profile Name" :items="['commission1']"
              color="#002478" variant="outlined" />
          </div>
          <div class="select-service-btn-container">
            <v-btn color="#002478" class="select-service-btn">Save Changes
            </v-btn>
          </div>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "~/components/reusable/mobile-header.vue";
import NewHeader from "../../../../components/setting/newHeader.vue";

const visible = ref(false);
const items = [
  { id: 1, staff: "Albred", name: "Commission 1" },
  { id: 2, staff: "Mia", name: "Commission 2" },
  { id: 3, staff: "Laura", name: "Commission 3" },
  { id: 4, staff: "John", name: "Commission 4" },
];
</script>

<style scoped src="../../promo-code/promo-code.css" />
<style scoped src="./staff-commission.css" />
<style scoped>
.card-container {
  max-width: 100rem !important;
}
</style>