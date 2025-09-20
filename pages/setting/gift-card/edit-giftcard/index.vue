<template>
  <v-form class="main">
    <Header fromPage="Setting" title="Gift Card" subtitle="Edit Gift Card" switch="Available for online purchase"
      btnContained="Save" toPage="/setting/gift-card/manage-giftcard" :crossIcon="true" :headerBtnContain="true"
      centerPage="/setting/gift-card" />
    <MobileHeader title="Edit New Gift Card" fromPage="/setting/gift-card" blank=" " />
    <div class="card-container">
      <div class="card-main">
        <div class="content-container">
          <div class="info-left none">
            <h5>Basic Details of Gift Card</h5>
            <p>
              Add details below to set up your Gift Card. When you're done, your clients will be able to access and purchase your Gift Card through the Salonnz app.
            </p>
          </div>
          <v-card class="input-card">
            <div class="input-container">
              <v-text-field class="details-input mb-4" density="comfortable" color="#002478" label="Gift Card Name"
                variant="outlined" />
              <v-text-field class="details-input mb-4" density="comfortable" color="#002478" label="Current Balance"
                variant="outlined" />
            </div>
            <div class="input-container">
              <v-text-field type="date" class="details-input mb-4" density="comfortable" color="#002478"
                label="Valid From" variant="outlined" />
              <v-text-field type="date" class="details-input mb-4" density="comfortable" color="#002478" label="Expiry"
                variant="outlined" />
            </div>
          </v-card>
        </div>

        <div class="content-container valid_service">
          <div class="info-left">
            <h5>Valid Services</h5>
          </div>
          <v-card class="input-card">
            <div v-if="selectedItem">
              <div class="border rounded d-flex align-center justify-space-between pa-4 mb-4 selected-card">
                <h2 class="font-color">Knotless Box Braids</h2>
                <h2 class="blue-font">From $25</h2>
                <div>
                  <v-icon color="#f00">mdi-delete</v-icon>
                </div>
              </div>
              <div class="border rounded d-flex align-center justify-space-between pa-4 mb-4 selected-card">
                <h2 class="font-color">Knotless Box Braids</h2>
                <h2 class="blue-font">From $25</h2>
                <div>
                  <v-icon color="#f00">mdi-delete</v-icon>
                </div>
              </div>
              <div class="border rounded d-flex align-center justify-space-between pa-4 mb-4 selected-card">
                <h2 class="font-color">Knotless Box Braids</h2>
                <h2 class="blue-font">From $25</h2>
                <div>
                  <v-icon color="#f00">mdi-delete</v-icon>
                </div>
              </div>
            </div>
            <h2 class="blue-font text-center cursor-pointer" @click="showService = !showService">
              <v-icon>mdi-plus-circle-outline</v-icon> Add new services
            </h2>
          </v-card>
        </div>
      </div>
    </div>
    <service :showService="showService" @callparentFun="selectedItemFun" />
    <staff :showStaff="showStaff" />
    <div class="Save hide-desktop">
      <v-btn class="btn-containined">Save</v-btn>
    </div>
    <StickyBottom />
  </v-form>
</template>

<script>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import service from "~/components/service/service.vue";
import staff from "~/components/reusable/right-drawer/staff.vue";

useHead({ title: "Settings/GiftCard/Edit Gift Card" });
definePageMeta({ layout: false });

export default {
  data() {
    return {
      showService: false,
      showStaff: false,
      selectedItem: false,
    };
  },
  components: {
    Header,
    MobileHeader,
    service,
    staff,
  },
  methods: {
    selectedItemFun() {
      this.selectedItem = true;
      this.showService = false;
    },
  },
};
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../add-giftcard/add-giftcard.css" />