<template>
  <div class="side-bar-container staff-sidebar appointment-sidebar" v-if="currentView == 'gift-card-payment'">
    <v-card>
      <div class="sidebar-header">
        <v-icon @click="handleCurrentView('new-sale')" icon="mdi-close" size="24" color="#566A7F" />
        <p class="card-title-text">Find a card</p>
        <p />
      </div>
      <div>
        <div class="sidebar-card-content">
          <div class="sidebar-card-main">
            <v-card style="box-shadow: none;">
              <v-tabs v-model="tab" class="bothTabs">
                <v-tab value="one">By card number</v-tab>
                <v-tab value="two">By client name</v-tab>
              </v-tabs>
              <v-window v-model="tab">
                <v-window-item value="one">
                  <div class="search-container">
                    <input placeholder="Enter card number" type="search" v-model="searchTerm" />
                    <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                  </div>
                  <!-- List of gift cards by card number -->
                  <div v-if="!openMyCard" v-for="item in myGiftCard.giftcardList" :key="item.id"
                    @click="openMyCard = true; selectedGiftCard = item; selectedGiftType = 0;">
                    <div class="client-list__ jc-sb d-flex ai-c"
                      :class="{ 'bg-active': item.id == selectedGiftCard?.id }">
                      <div class="client-details d-flex ai-c col-g1">
                        <p class="clients-name capitalize-first">{{ item.name }}</p>
                      </div>
                      <div class="client-details d-flex ai-c col-g1">
                        <p class="clients-name capitalize-first">${{ item.balance }}</p>
                      </div>
                      <div class="radio-container" :class="{ 'active-radio': item.id == selectedGiftCard?.id }">
                        <v-icon icon="mdi-check" size="18" color="#fff" />
                      </div>
                    </div>
                  </div>
                  <!-- List of custom gift cards -->
                  <div v-if="!openMyCard" v-for="item in myGiftCard.custom" :key="item.id"
                    @click="openMyCard = true; selectedGiftCard = item; selectedGiftType = 1;">
                    <div class="client-list__ jc-sb d-flex ai-c"
                      :class="{ 'bg-active': item.id == selectedGiftCard?.id }">
                      <div class="client-details d-flex ai-c col-g1">
                        <p class="clients-name capitalize-first">Custom</p>
                      </div>
                      <div class="client-details d-flex ai-c col-g1">
                        <p class="clients-name capitalize-first">${{ item.balance }}</p>
                      </div>
                      <div class="radio-container" :class="{ 'active-radio': item.id == selectedGiftCard?.id }">
                        <v-icon icon="mdi-check" size="18" color="#fff" />
                      </div>
                    </div>
                  </div>
                  <EmptyCard imgsrc="../../../../assets/images/setting-icons/giftcard.png" text="No gift cards found"
                    v-if="myGiftCard.giftcardList?.length == 0 && myGiftCard.custom?.length == 0" />
                  <div class="showcard" v-if="openMyCard">
                    <ClientCard :item="selectedGiftCard" :itemType="selectedGiftType" :neededAmount="neededAmount"
                      @update="applyGiftcard" />
                  </div>
                </v-window-item>
                <v-window-item value="two">
                  <div class="search-container" v-if="!openCard">
                    <input placeholder="Enter card number" type="search" v-model="searchTerm" />
                    <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                  </div>
                  <div>
                    <!-- List of customers to select and view their gift cards -->
                    <div v-if="!openCard" v-for="(item, index) in allCustomers" :key="index" @click="SelectBg(index)">
                      <div class="client-list_">
                        <div class="client-list__ jc-sb d-flex ai-c" :class="{ 'bg-active': selectedIndex === index }">
                          <div class="client-details client-details- ai-c col-g1">
                            <div class="img_box">
                              <img v-if="item.image" class="clients-img" :src="item.image" alt="Image" />
                              <h1 class="capitalize-first" v-else>{{ item.fname.toUpperCase()[0] }}</h1>
                            </div>
                            <p class="clients-name capitalize-first">{{ item.name }}</p>
                          </div>
                          <div class="radio-container" :class="{ 'active-radio': selectedIndex === index }">
                            <v-icon icon="mdi-check" size="18" color="#fff" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="showcard" v-if="openCard">
                    <div class="search-container">
                      <input placeholder="Enter card number" type="search" v-model="searchTerm" />
                      <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                    </div>
                    <div>
                      <!-- List of gift cards by client name -->
                      <div v-if="!openCustomerCard" v-for="item in customerGiftCard.giftcardList" :key="item.id"
                        @click="openCustomerCard = true; selectedGiftCard = item; selectedGiftType = 0;">
                        <div class="client-list__ jc-sb d-flex ai-c"
                          :class="{ 'bg-active': item.id == selectedGiftCard?.id }">
                          <div class="client-details d-flex ai-c col-g1">
                            <p class="clients-name capitalize-first">{{ item.name }}</p>
                          </div>
                          <div class="client-details d-flex ai-c col-g1">
                            <p class="clients-name capitalize-first">${{ item.balance }}</p>
                          </div>
                          <div class="radio-container" :class="{ 'active-radio': item.id == selectedGiftCard?.id }">
                            <v-icon icon="mdi-check" size="18" color="#fff" />
                          </div>
                        </div>
                      </div>
                      <!-- List of custom gift cards by client name -->
                      <div v-if="!openCustomerCard" v-for="item in customerGiftCard.custom" :key="item.id"
                        @click="openCustomerCard = true; selectedGiftCard = item; selectedGiftType = 1;">
                        <div class="client-list__ jc-sb d-flex ai-c"
                          :class="{ 'bg-active': item.id == selectedGiftCard?.id }">
                          <div class="client-details d-flex ai-c col-g1">
                            <p class="clients-name capitalize-first">Custom</p>
                          </div>
                          <div class="client-details d-flex ai-c col-g1">
                            <p class="clients-name capitalize-first">${{ item.amount }}</p>
                          </div>
                          <div class="radio-container" :class="{ 'active-radio': item.id == selectedGiftCard?.id }">
                            <v-icon icon="mdi-check" size="18" color="#fff" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <EmptyCard imgsrc="../../../../assets/images/setting-icons/giftcard.png" text="No gift cards found"
                      v-if="customerGiftCard.giftcardList?.length == 0 && customerGiftCard.custom?.length == 0" />
                    <div class="showcard" v-if="openCustomerCard">
                      <ClientCard :item="selectedGiftCard" :itemType="selectedGiftType" :neededAmount="neededAmount"
                        @update="applyGiftcard" />
                    </div>
                  </div>
                </v-window-item>
              </v-window>
            </v-card>
          </div>
        </div>
      </div>
    </v-card>
    <div class="select-service-btn-container" v-if="applyBtn">
      <v-btn class="select-service-btn" color="#002478" @click="apply">
        <span class="btn-containined">Save</span>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
import { useClientStore } from "@/store/client";
import EmptyCard from '@/components/reusable/empty-card.vue';
import ClientCard from "@/components/quick-sale/sidebar/client-card.vue";

const { checkGiftCard } = useQuickSale();
const { getCustomerList } = useCustomer();
const clientStore = useClientStore();
const { $toast } = useNuxtApp();

const props = defineProps({
  currentView: { type: String },
  servicesIds: { type: Array },
  neededAmount: { type: String }
});
const emit = defineEmits(["current-view-update", "apply-giftcad"]);

const tab = ref('one');
const myGiftCard = ref({
  giftcardList: [],
  custom: []
});
const applyBtn = ref(false);
const customerGiftCard = ref({
  giftcardList: [],
  custom: []
});
const allCustomers = ref(null);
const selectedGiftCard = ref(null);
const selectedGiftType = ref(0);
const used_credit = ref(0);
const openMyCard = ref(false);
const openCustomerCard = ref(false);
const openCard = ref(false);
const selectedIndex = ref(null);
const neededAmount = ref(10000);

// Emits the current view update event
const handleCurrentView = (params) => {
  emit('current-view-update', params)
}

// Handles customer selection and retrieves their gift cards
const SelectBg = (index) => {
  selectedIndex.value = index;
  let customer_email = allCustomers.value[index];
  getGiftcard(customer_email.email, 1);
  openCard.value = true;
  openCustomerCard = false;
}

// Retrieves gift card data based on customer email and type
const getGiftcard = async (customer_email, type) => {
  var res = await checkGiftCard({
    customer_email: customer_email
  });
  if (res.status == true) {
    let gifts = [];
    res.giftcard.forEach(e => {
      let exists = false;
      e.groups.forEach(f => {
        if (props.servicesIds.includes(f.id)) {
          exists = true;
        }
      });
      if (exists) {
        gifts.push(e);
      }
    });
    if (type == 1) {
      customerGiftCard.value = {
        giftcardList: gifts,
        custom: res.custom_giftcard.filter(f => f.balance > 0)
      }
    } else {
      myGiftCard.value = {
        giftcardList: gifts,
        custom: res.custom_giftcard.filter(f => f.balance > 0)
      };
    }
  } else {
    $toast.error("Something went wrong!");
  }
}

// Updates the used credit and checks if the apply button should be enabled
const applyGiftcard = (data) => {
  used_credit.value = data.value;
  if (used_credit.value == "" || parseInt(neededAmount.value) < parseInt(used_credit.value) || data.exceed) {
    applyBtn.value = false;
  } else {
    applyBtn.value = true;
  }
}

// Emits the apply gift card event with the selected gift card details
const apply = () => {
  emit('apply-giftcard', {
    id: selectedGiftCard.value.id,
    type: selectedGiftType.value,
    name: selectedGiftType.value == 0 ? selectedGiftCard.value.name : 'Custom',
    value: used_credit.value
  });
}

onBeforeMount(async () => {
  if (clientStore.quickSaleData) {
    let customer_email = clientStore.quickSaleData.email;
    getGiftcard(customer_email, 0);
  }
  let { data } = await getCustomerList();
  allCustomers.value = data;
  neededAmount.value = props.neededAmount;
});
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../pages/client/client.css" />
<style scoped src="../../../pages/staff/staff.css" />
<style scoped src="../../../pages/client/add-client/add-client.css" />
<style scoped>
.card-title-text {
  font-size: var(--font-size-semi-large) !important;
}

.search-container input {
  padding: 0 !important;
}

.search-container {
  margin: 1rem 0 0 0 !important;
  position: sticky;
}

.client-list__ {
  border-radius: 0.625rem;
  background: var(--card-background-color);
  box-shadow: 0px 1px 4px 0px rgba(0, 0, 0, 0.25);
  padding: 0.88rem 1rem;
  margin: 1.5rem 0.2rem;
  cursor: pointer;
}

.client-list__:hover {
  background: #EEF3FF !important;
}

.img_box {
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 100%;
  border: 1px solid var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.clients-img {
  width: 100%;
  height: 100%;
  width: 80%;
  height: 80%;
  border-radius: 100%;
}

.clients-name {
  color: var(--text-color);
  font-size: var(--font-size-xxx-small);
  font-weight: var(--font-weight-bold);
}

.bg-active {
  background: #EEF3FF !important;
}

.radio-container {
  width: 1.8rem;
  height: 1.8rem;
  border: 0.1rem solid #002478;
  background-color: #fff;
  border-radius: 10rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.active-radio {
  background-color: #002478 !important;
}

.showcard {
  margin: 2.5rem 0 3.5rem 0;
}

.v-btn {
  letter-spacing: 0 !important;
}

.staff-sidebar .sidebar-card-main {
  height: 100vh;
}

:deep(.v-slide-group__content) {
  justify-content: center !important;
}

.client-list_main {
  overflow-y: scroll;
  height: calc(100vh - 10rem);
  padding-bottom: 6rem;
}

.sidebar-card-content {
  overflow: hidden !important;
}

.client-details- {
  display: grid;
  grid-template-columns: 0fr 2fr;
}

@media (max-width: 950px) {
  .sidebar-card-content {
    padding: 1rem 0 6rem 0;
    height: 100vh;
    overflow: hidden !important;
  }

  .client-list_main {
    padding-bottom: 4rem;
  }
}
</style>