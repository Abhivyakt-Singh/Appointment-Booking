<template>
  <div class="loader-container" v-if="isLoading">
    <v-progress-circular color="purple" indeterminate />
  </div>
  <div class="main bg-color" v-else>
    <NewHeader fromPage="Setting" title="Promo Code" toPage="/setting" toCenterPage="/setting/promo-code"
      rightArrow="true" />
    <MobileHeader title="Promo Code" fromPage="/setting" toPage="/setting" />
    <div class="card-container position-relative">
      <div style="flex:1">
        <div class="promocode  card-bg-color">
          <NuxtLink to="/setting/promo-code/add-promocode">
            <v-btn class="fab-icon visible-desktop" color="#002478" icon="mdi-plus" />
            <v-btn class="fab-icon desktop-hide" color="#002478" icon="mdi-plus">
              <v-icon icon="mdi-plus" />
            </v-btn>
          </NuxtLink>
          <v-table class="display-desktop card-bg-color">
            <thead>
              <tr class="tableHead">
                <th class="text-left blue-font font-weight-bold">Promo Code</th>
                <th class="text-left blue-font font-weight-bold">Discount</th>
                <th class="text-left blue-font font-weight-bold">Usage Count</th>
                <th class="text-left blue-font font-weight-bold">Status</th>
                <th class="text-left blue-font font-weight-bold"></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in promoCodeList" :key="item.id" class="capitalize-first promoItemName ">
                <td>{{ item.name }}</td>
                <td>
                  {{ item.discount_type !== 1 ? `${dynamicCurrency.currency}${item.discount_amount}` :
                    `${item.discount_amount}%` }}
                </td>
                <td>0/5</td>
                <td class="">
                  <span :class="Number(item.status) === 1 ? 'active' : 'inactive'">
                    {{ Number(item.status) === 1 ? "Active" : "Inactive" }}
                  </span>
                </td>
                <td>
                  <div class="d-flex action-btn">
                    <v-icon class="mr-4"
                      @click="async () => await navigateTo(`/setting/promo-code/edit-promocode/${item.id}`)">mdi-pencil</v-icon>
                    <v-icon @click="deletePromoCodeByIdHandler(item.id)" color="#f00">mdi-delete</v-icon>
                  </div>
                </td>
              </tr>
            </tbody>
          </v-table>
          <div class="display-mobile">
            <div class="search-container">
              <input placeholder="Search..." type="search" />
              <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
            </div>
            <div v-for="item in promoCodeList" :key="item.id"
              class="promocode-container border rounded pa-3 d-flex align-center justify-space-between font-color">
              <div class="promo-detail mobilePromo">
                <div><strong>Promo Code :</strong> {{ item.name }}</div>
                <div>
                  <strong>Discount :</strong>
                  {{ item.discount_type !== 1 ? `$${item.discount_amount}` : `${item.discount_amount}%` }}
                </div>
                <div class="mobileStatus">
                  <strong>Status :</strong>
                  <span :class="Number(item.status) === 1 ? 'active' : 'inactive'">
                    {{ Number(item.status) === 1 ? "Active" : "Inactive" }}
                  </span>
                </div>
              </div>
              <div>
                <p class="mb-2 mobilePromo"><strong>Usage Count:</strong> 0/5</p>
                <p class="text-right">
                  <v-icon class="mr-4"
                    @click="async () => await navigateTo(`/setting/promo-code/edit-promocode/${item.id}`)">
                    mdi-pencil
                  </v-icon>
                  <v-icon color="#f00" class="ml-6" @click="deletePromoCodeByIdHandler(item.id)">
                    mdi-delete
                  </v-icon>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastModal />
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "~/components/reusable/mobile-header.vue";
import NewHeader from "../../../components/setting/newHeader.vue";
import ToastModal from "@/components/toast-modal";
import { useToasterStore } from "@/store/toaster";

const { getPromoCodeList, deletePromoCodeById } = usePromoCode();
const toasterStore = useToasterStore();

const promoCodeList = ref([]);
const isLoading = ref(false);
const dynamicCurrency = ref('');

const currency = localStorage.getItem("business");
dynamicCurrency.value = JSON.parse(currency || {});

const deletePromoCodeByIdHandler = async (id) => {
  const { status, errors, message } = await deletePromoCodeById(id);
  if (status) {
    toasterStore.success({ text: `${message} ` });
    isLoading.value = !isLoading.value;
    const { data } = await getPromoCodeList();
    promoCodeList.value = data;
    isLoading.value = !isLoading.value;

  } else {
    toasterStore.error({ text: errors });
  }
};

onBeforeMount(async () => {
  isLoading.value = !isLoading.value;
  const { data } = await getPromoCodeList();
  promoCodeList.value = data;
  isLoading.value = !isLoading.value;
});
</script>

<style scoped src="./promo-code.css" />
<style scoped>
.card-container {
  max-width: 100rem;
}
</style>