<template>
  <div class="main bg-color">
    <MobileHeader title="Commission Profile" fromPage="/setting/payroll" toPage="/setting/payroll" />
    <NewHeader fromPage="Setting" title="Payroll" subtitle="Commission Profile" toPage="/setting"
      toCenterPage="/setting/payroll" rightArrow="true" />
    <div class="card-container">
      <div style="flex:1">
        <div class="promocode position-relative card-bg-color">
          <NuxtLink to="/setting/payroll/add-commission-profile">
            <v-btn class="fab-icon visible-desktop" color="#002478" icon="mdi-plus" />
            <v-btn class="fab-icon desktop-hide" color="#002478" icon="mdi-plus">
              <v-icon icon="mdi-plus" />
            </v-btn>
          </NuxtLink>
          <v-table>
            <thead>
              <tr>
                <th class="text-center blue-font font-weight-bold">Profile Name</th>
                <th class="text-center blue-font font-weight-bold">Commission Type</th>
                <th class="text-center blue-font font-weight-bold">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in items" :key="item.id">
                <td>
                  <div class="d-flex align-center justify-center">
                    <img src="~/assets/images/earning.png" alt="" width="20" class="mr-name" />
                    {{ item.name }}
                  </div>
                </td>
                <td class="text-center">{{ item.type }}</td>
                <td class="text-center"><v-icon class="mr-pencil">mdi-pencil</v-icon></td>
              </tr>
            </tbody>
          </v-table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "~/components/reusable/mobile-header.vue";
import NewHeader from "../../../../components/setting/newHeader.vue";

const items = [
  { id: 1, name: "Commission 1", type: "Commission by target" },
  { id: 2, name: "Commission 2", type: "Commission by item" },
  { id: 3, name: "Commission 3", type: "Commission by item" },
  { id: 4, name: "Commission 4", type: "Commission by target" },
];
</script>

<style scoped src="../../promo-code/promo-code.css" />
<style scoped src="./commission-profile.css" />
<style scoped>
.card-container {
  max-width: 100rem;
}

.promocode .v-table {
  max-width: 100vw;
  overflow: auto;
}

:deep(.promocode .v-table table > thead th),
:deep(.promocode .v-table table > tbody td) {
  width: 33.3333% !important;
}

.mr-name {
  margin-right: 4rem;
  margin-left: -4.5rem;
}

@media (max-width: 950px) {
  .card-container {
    margin-top: 0;
  }

  .mr-name {
    margin-right: 1rem;
    margin-left: -1rem;
  }

  .mr-pencil {
    margin-right: 1rem;
  }
}
</style>