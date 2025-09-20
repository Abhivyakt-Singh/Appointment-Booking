<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <Header fromPage="Setting" title="Reward Points" btnContained="Save" toPage="/setting" btnContainedType="sumbit"
      :crossIcon="true" :headerBtnContain="true" centerPage="/setting/reward-point" />
    <MobileHeader title="Reward Points" fromPage="/setting" blank=" " />
    <div class="card-container mt-8">
      <div class="card-main">
        <div class="content-container">
          <div class="info-left none">
            <h5>Earning Points</h5>
          </div>
          <v-card class="input-card">
            <div class="d-flex align-center reward mb-4 reward-row"
              :class="{ 'faded-text': !rewardPointInfo.is_enable_service }">
              <div class="d-flex align-start">
                <div class="mr-4 d-flex" style=" flex-shrink: 0;">
                  <v-checkbox label="Earn" v-model="rewardPointInfo.is_enable_service" :true-value="true"
                    :false-value="false" />
                </div>
                <div class="earn-input" style="width:fit-content;">
                  <div class="d-flex align-center mob-field">
                    <v-text-field type="number" class="details-input mr-4" density="comfortable" color="#002478"
                      variant="outlined" v-model="rewardPointInfo.sevice_points"
                      :disabled="!rewardPointInfo.is_enable_service" />
                    <p class="mr-4">Point(s) for every</p>
                  </div>
                  <div class="d-flex align-center">
                    <v-text-field type="number" class="details-input mr-4" density="comfortable" color="#002478"
                      variant="outlined" v-model="rewardPointInfo.sevice_point_for_amt"
                      :disabled="!rewardPointInfo.is_enable_service" />
                    <p class="mr-4">Spent on services</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="d-flex align-center reward mb-4 reward-row"
              :class="{ 'faded-text': !rewardPointInfo.is_enable_service }">
              <div class="d-flex align-start">
                <div class="mr-4 d-flex" style=" flex-shrink: 0;">
                  <v-checkbox label="Earn" v-model="rewardPointInfo.is_enable_service" :true-value="true"
                    :false-value="false" />
                </div>
                <div class="earn-input" style="width:fit-content;">
                  <div class="d-flex align-center mob-field">
                    <v-text-field type="number" class="details-input mr-4" density="comfortable" color="#002478"
                      variant="outlined" v-model="rewardPointInfo.product_points"
                      :disabled="!rewardPointInfo.is_enable_product" />
                    <p class="mr-4">Point(s) for every</p>
                  </div>
                  <div class="d-flex align-center">
                    <v-text-field type="number" class="details-input mr-4" density="comfortable" color="#002478"
                      variant="outlined" v-model="rewardPointInfo.product_point_for_amt"
                      :disabled="!rewardPointInfo.is_enable_product" />
                    <p class="mr-4">Spent on products</p>
                  </div>
                </div>
              </div>
            </div>
          </v-card>

        </div>
        <div class="content-container">
          <div class="info-left none">
            <h5>Redeeming Points</h5>
          </div>
          <v-card class="input-card">
            <v-tabs v-model="tab">
              <v-tab value="one">Dollar Discount</v-tab>
              <v-tab value="two">Free Services</v-tab>
              <v-tab value="three">Free Products</v-tab>
            </v-tabs>

            <v-window v-model="tab" class="border-t pt-4 mt-4">
              <v-window-item value="one">
                <div v-for="(discount, index) in rewardPointInfo.discounts" :key="index">
                  <form>
                    <div class="d-flex align-center justify-center mb-4">
                      <div class="input-width mr-8">
                        <v-text-field type="number" label="Dollar Discount" v-model="discount.discount_amount"
                          class="details-input" density="comfortable" color="#002478" variant="outlined" />
                      </div>
                      <div class="input-width mr-8">
                        <v-text-field type="number" label="Point Needed" v-model="discount.point" class="details-input"
                          density="comfortable" color="#002478" variant="outlined" />
                      </div>
                      <v-icon color="#f00" @click="removeDiscountItem(index)">mdi-delete</v-icon>
                    </div>
                  </form>
                </div>

                <h2 class="blue-font text-center my-8" @click="addDiscountItem">
                  <v-icon>mdi-plus-circle-outline</v-icon> Add new discount
                </h2>
              </v-window-item>

              <v-window-item value="two">
                <div class="w-50">
                  <v-select type="number" label="Services" :items="freeServicesItems" class="details-input"
                    density="comfortable" color="#002478" variant="outlined" item-title="name" item-value="id"
                    @update:modelValue="freeServicesHandler" />
                </div>
                <v-table>
                  <thead>
                    <tr>
                      <th class="text-left font-weight-bold">Services</th>
                      <th class="text-left font-weight-bold">Price</th>
                      <th class="text-left font-weight-bold">Points Needed</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in rewardPointInfo.free_services" :key="index">
                      <td class="w-25">{{ item.name }}</td>
                      <td class="w-25">${{ item.price_options[0].price }}</td>
                      <td class="w-25">
                        <v-text-field type="number" label="" class="details-input" density="comfortable" color="#002478"
                          variant="outlined" v-model="item.point_needed" />
                      </td>
                      <td class="w-25">
                        <v-icon color="#f00" @click="removeFreeServiceItem(index)">mdi-delete</v-icon>
                      </td>
                    </tr>
                  </tbody>
                </v-table>
              </v-window-item>

              <v-window-item value="three">
                <div class="w-50">
                  <v-select type="number" label="Products" :items="freeProductsItems" class="details-input"
                    density="comfortable" color="#002478" variant="outlined" item-title="name" item-value="id"
                    @update:modelValue="freeProductsHandler" />
                </div>
                <v-table>
                  <thead>
                    <tr>
                      <th class="text-left font-weight-bold">Products</th>
                      <th class="text-left font-weight-bold">Price</th>
                      <th class="text-left font-weight-bold">Points Needed</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item, index) in rewardPointInfo.free_products" :key="index">
                      <td class="w-25">{{ item.name }}</td>
                      <td class="w-25">${{ item.unit_price }}</td>
                      <td class="w-25">
                        <v-text-field type="number" label="" class="details-input" density="comfortable" color="#002478"
                          variant="outlined" v-model="item.point_needed" />
                      </td>
                      <td class="w-25">
                        <v-icon color="#f00" @click="removeFreeProductItem(index)">mdi-delete</v-icon>
                      </td>
                    </tr>
                  </tbody>
                </v-table>
              </v-window-item>
            </v-window>
          </v-card>
        </div>
        <div class="content-container ">
          <div class="info-left none">
            <h5>Expiry Time frame</h5>
          </div>
          <v-card class="input-card">
            <div class="exp-time">
              <div>
                <v-radio-group inline class="mr-8" v-model="rewardPointInfo.expire_type">
                  <v-radio label="Never" :value="1" @click="show = false" />
                  <v-radio label="After" :value="2" @click="show = true" />
                </v-radio-group>
              </div>
              <div class="d-flex align-center" v-if="show">
                <div class="mr-6 w-50">
                  <v-text-field type="number" class="details-input" density="comfortable" color="#002478"
                    variant="outlined" v-model="rewardPointInfo.expire_after" />
                </div>
                <div class="w-50">
                  <v-select class="details-input" density="comfortable" :items="expireDateItems" item-title="title"
                    item-value="value" color="#002478" variant="outlined" v-model="rewardPointInfo.expire_date" />
                </div>
              </div>
            </div>
          </v-card>
        </div>
      </div>
    </div>
    <StickyBottom rightText="Save" />
  </v-form>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "~/components/reusable/sticky-bottom.vue";

definePageMeta({ layout: false });

const { getService } = useService();
const { getProductList } = useProduct();
const { createRewardPoint } = useRewardPoint();
const { $router, $toast } = useNuxtApp();

const tab = ref(null);
const show = ref(false);
const freeServicesItems = ref([]);
const freeProductsItems = ref([]);
const rewardPointInfo = ref({
  is_enable_service: true,
  sevice_points: 0,
  sevice_point_for_amt: 0,
  is_enable_product: true,
  product_points: 0,
  product_point_for_amt: 0,
  status: "1",
  expire_date: "2002-04-01",
  expire_after: 0,
  products: [
    {
      product_id: "1",
      point_needed: "400",
    },
  ],
  services: [
    {
      service_id: "1",
      point_needed: "400",
    },
  ],
  discounts: [
    {
      discount_amount: 0,
      point: 0,
      minimum_order_amount: "500",
    },
  ],
  free_services: [],
  free_products: [],
  expire_type: 1,
});
const expireDateItems = [
  { title: "Days", value: "2002-04-01" },
  { title: "Weeks", value: "2003-04-01" },
  { title: "Months", value: "2003-04-01" },
  { title: "Years", value: "2003-04-01" },
];

const addDiscountItem = () => {
  const newItem = {
    discount_amount: "",
    point: "",
    minimum_order_amount: "",
  };
  rewardPointInfo.value.discounts.splice(rewardPointInfo.value.discounts.length, 0, newItem);
};

const removeDiscountItem = (index) => {
  rewardPointInfo.value.discounts.splice(index, 1);
};

const freeServicesHandler = (id) => {
  rewardPointInfo.value.free_services.push({
    ...freeServicesItems.value.find((item) => item.id === id),
    service_id: id,
    point_needed: 0,
  });
  freeServicesItems.value = freeServicesItems.value.filter(
    (item) => item.id !== id
  );
};

const freeProductsHandler = (id) => {
  rewardPointInfo.value.free_products.push({
    ...freeProductsItems.value.find((item) => item.id === id),
    service_id: id,
    point_needed: 0,
  });
  freeProductsItems.value = freeProductsItems.value.filter(
    (item) => item.id !== id
  );
};

const removeFreeServiceItem = (index) => {
  rewardPointInfo.value.free_services.splice(index, 1);
};

const removeFreeProductItem = (index) => {
  rewardPointInfo.value.free_products.splice(index, 1);
};

onBeforeMount(async () => {
  const { data } = await getService();
  freeServicesItems.value = data;
});

onBeforeMount(async () => {
  const { data } = await getProductList();
  freeProductsItems.value = data;
});

const onSubmitHandler = async () => {
  try {
    const data = await createRewardPoint({
      ...rewardPointInfo.value,
    });
    $toast.success(data?.message);
    $router.back();
  } catch (error) {
    $toast.error("Something Went Wrong!");
  }
};
</script>

<style scoped src="../../client/add-client/add-client.css" />
<style scoped src="./reward-point.css" />
<style scoped>
.faded-text {
  opacity: 0.5;
}
</style>