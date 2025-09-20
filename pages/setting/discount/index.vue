<template>
  <div class="main bg-color">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <MobileHeader title="Discount" fromPage="/setting" toPage="/setting" />
      <NewHeader fromPage="Setting" title="Discount" toPage="/setting" toCenterPage="/settings/discount"
        rightArrow="true" />
      <div class="card-container position-relative">

        <div style="flex: 1">
          <div class="display-mobile">
            <div class="search-container ">
              <input placeholder="Search..." type="search" v-model="searchTerm" />
              <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
            </div>
          </div>

          <div class="promocode">
            <v-btn class="fab-icon " color="#002478" icon="mdi-plus" @click="discount = !discount" />
            <div class="display-desktop" style="width: 50%; margin-top: 1rem; justify-content: start ">
              <div class="search-container ">
                <input placeholder="Search..." type="search" v-model="searchTerm" />
                <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
              </div>
            </div>
            <v-table class="display-desktop" style="width: 100%;">
              <thead>
                <tr>
                  <th class="text-left blue-font font-weight-bold">Discount Name</th>
                  <th class="text-left blue-font font-weight-bold">Discount Type</th>
                  <th class="text-left blue-font font-weight-bold">Discount Amount</th>
                  <th class="text-left blue-font font-weight-bold" />
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in discounts" :key="item.id">
                  <td class="capitalize-first">{{ item.name }}</td>
                  <td>
                    <span v-if="item?.type == 0">Fixed </span>
                    <span v-else>Percentage </span>
                  </td>
                  <td>{{ item.amount }}</td>
                  <td>
                    <div class="d-flex action-btn">
                      <v-icon class="mr-4" @click="discountDetail(item?.id)">mdi-pencil</v-icon>
                      <v-icon color="#f00" @click="discountDetaildelete(item?.id)">mdi-delete</v-icon>
                    </div>
                  </td>
                </tr>
              </tbody>
            </v-table>
            <div :class="isLoading && 'loading-none'" class="No-Discount" v-if="discounts.length === 0">
              <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/discount-shape.png"
                text="No Discount Added Yet!" subText="Create discount and offer them together with your sevices." />
            </div>
            <div class="display-mobile" style=" padding-bottom: 2rem;">
              <div class="promocode-container border rounded pa-3 d-flex align-center justify-space-between font-color"
                v-for="item in discounts" :key="item.id">
                <div class="promo-detail">
                  <div><strong>Discount Name :</strong> {{ item.name }}</div>
                  <div>
                    <strong>Discount Type :</strong>
                    <span v-if="item.type == 0">Fixed</span>
                    <span v-else>Percentage</span>
                  </div>
                  <div>
                    <strong>Discount Amount :</strong>
                    <span v-if="item.type == 0">{{ item.amount | currency }}</span>
                    <span v-else>{{ item.amount }}%</span>
                  </div>
                </div>
                <div>
                  <p class="text-right">
                    <v-icon @click="discountDetail(item?.id)">mdi-pencil</v-icon>
                    <v-icon color="#f00" class="ml-6" @click="discountDetaildelete(item?.id)">mdi-delete</v-icon>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-------------------------------------add sidebar------------------------>
      <div class="side-bar-container" v-if="discount">
        <v-form class="main" @submit.prevent="onSubmitHandler">
          <v-card>
            <div class="sidebar-header">
              <v-icon icon="mdi-close" size="24" color="#566A7F" @click="discount = false" />
              <p class="card-title-text">Add Discount</p>
              <p />
            </div>

            <div class="sidebar-card-content">
              <div class="sidebar-card-main pt-12">
                <v-text-field class="details-input mb-10" density="comfortable" color="#002478" label="Discount Name"
                  v-model="discountInfo.name" :rules="[(v) => !!v || 'Discount is required']"
                  variant="outlined" />
                <v-select class="details-input mb-10" density="comfortable" color="#002478" label="Discount Type"
                  :items="[
                    { title: 'Fixed', value: 0 },
                    { title: 'Percentage', value: 1 },
                  ]" v-model="discountInfo.type" variant="outlined" />
                <v-text-field v-if="discountInfo.type === 0" :prefix="businessState?.currency" class="details-input"
                  density="comfortable" color="#002478" label="Discount Amount"
                  :rules="[(v) => !!v || 'Discount Amount is required']" variant="outlined"
                  v-model="discountInfo.amount" />

                <v-text-field append-inner-icon="mdi mdi-percent" v-if="discountInfo.type === 1" class="details-input"
                  density="comfortable" color="#002478" label="Discount Amount"
                  :rules="[(v) => !!v || 'Discount Amount is required']" variant="outlined"
                  v-model="discountInfo.amount" />
              </div>
            </div>
          </v-card>
          <div class="select-service-btn-container">
            <v-btn color="#002478" type="submit" class="select-service-btn">Save</v-btn>
          </div>
        </v-form>
      </div>
      <!-------------------------------------edit sidebar------------------------>
      <div class="side-bar-container" v-if="openEdit">
        <v-form class="main" @submit.prevent="onSubmitHandlerEdit">
          <v-card>
            <div class="sidebar-header">
              <v-icon icon="mdi-close" size="24" color="#566A7F" @click="openEditHandle" />
              <p class="card-title-text">Edit Discount</p>
              <p />
            </div>
            <div class="sidebar-card-content">
              <div class="sidebar-card-main pt-12">
                <v-text-field class="details-input mb-10" :rules="[(v) => !!v || 'Discount  is required']"
                  density="comfortable" v-model="discountInfo.name" color="#002478" label="Discount Name"
                  variant="outlined" />
                <v-select class="details-input mb-10" density="comfortable"
                  :rules="[(v) => !!v || 'Discount Type is required']" :items="[
                    { title: 'Fixed', value: 0 },
                    { title: 'Percentage', value: 1 },
                  ]" v-model="discountInfo.type" color="#002478" label="Discount Type" variant="outlined" />
                <v-text-field v-if="discountInfo.type === 0" :prefix="businessState?.currency" class="details-input"
                  density="comfortable" color="#002478" label="Discount Amount"
                  :rules="[(v) => !!v || 'Discount Amount is required']" variant="outlined"
                  v-model="discountInfo.amount" />

                <v-text-field append-inner-icon="mdi mdi-percent" v-if="discountInfo.type === 1" class="details-input"
                  density="comfortable" color="#002478" label="Discount Amount"
                  :rules="[(v) => !!v || 'Discount Amount is required']" variant="outlined"
                  v-model="discountInfo.amount" />
              </div>
            </div>
          </v-card>
          <div class="select-service-btn-container">
            <v-btn color="#002478" class="select-service-btn" type="submit">Save</v-btn>
          </div>
        </v-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "~/components/reusable/mobile-header.vue";
import NewHeader from "@/components/setting/newHeader.vue";
import { useToasterStore } from "@/store/toaster";
import EmptyPage from "~/components/reusable/emptyPage.vue";

useHead({ title: "Settings/Discount" });

const toasterStore = useToasterStore();
const { createDiscount } = useDiscount();
const { getDiscountById, updateDiscount, deleteDiscountById } = useDiscount();
const { getDiscount } = useDiscount();

const businessState = ref('');
const openEdit = ref(false);
const discounts = ref(null);
const discount = ref(false);
const allDiscounts = ref();
const isLoading = ref(false);
const searchTerm = ref("");
const discountInfo = ref({
  name: "",
  type: 0,
  amount: "",
});

const onSubmitHandler = async () => {
  if (
    !discountInfo.value.name &&
    !discountInfo.value.type &&
    !discountInfo.value.amount
  ) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    return;
  }
  try {
    await createDiscount(discountInfo.value);
    let { data } = await getDiscount();
    discounts.value = data;
    toasterStore.success({ text: "Discount Created Successfully" });
  } catch (error) {
    toasterStore.error({ text: "Something Went Wrong" });
  } finally {
    discount.value = !discount.value;
    discountInfo.value = {
      name: "",
      type: 0,
      amount: "",
    };
  }
};

const onSubmitHandlerEdit = async () => {
  if (
    !discountInfo.value.name &&
    !discountInfo.value.type &&
    !discountInfo.value.amount
  ) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    return;
  }

  const { status } = await updateDiscount({
    ...discountInfo.value,
    discount_id: discountInfo.value.id,
  });

  if (status) {
    let { data } = await getDiscount();
    discounts.value = data;
    toasterStore.success({ text: "Discount Updated Successfully" });
    openEdit.value = !openEdit.value;
    discountInfo.value = {
      name: "",
      type: 0,
      amount: "",
    };
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
};

// search filter on discount info
watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value) {
      const keyword = searchTerm.value.toLowerCase();
      const filteredDiscounts = allDiscounts.value.filter(({ name, amount}) =>
        name.toLowerCase().includes(keyword)
        || amount.toString().includes(keyword)
      );
      if(filteredDiscounts.length){
        discounts.value = filteredDiscounts
      }else{
        discounts.value = ''
      }

    } else {
      discounts.value = allDiscounts.value;
    }
  }
);

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  isLoading.value = !isLoading.value;
  let { data } = await getDiscount();
  discounts.value = data;
  isLoading.value = !isLoading.value;
  allDiscounts.value = discounts.value;
});

const openEditHandle = () => {
  openEdit.value = !openEdit.value;
  discountInfo.value = {
    name: "",
    type: 0,
    amount: "",
  };
};

const discountDetail = async (id) => {
  let { data } = await getDiscountById({ discount_id: id });
  discountInfo.value = { ...data, type: +data.type };
  openEdit.value = !openEdit.value;
};

const discountDetaildelete = async (id) => {
  if (id) {
    const { status } = await deleteDiscountById({ discount_id: id });
    if (status) {
      let { data } = await getDiscount();
      discounts.value = data;
      toasterStore.success({ text: "Discount Deleted Successfully" });
    } else {
      toasterStore.error({ text: "Something Went Wrong" });
    }
  }
};
</script>

<style scoped src="../promo-code/promo-code.css" />
<style scoped src="./discount.css" />
<style scoped>
.card-container {
  max-width: 100rem;
}

.loading-none {
  display: none;
}

.No-Discount {
  margin-left: 0%;
  margin-top: -47%;
}
</style>