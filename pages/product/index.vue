<template>
  <div class="main">
    <MobileHeader title="Product" toPage="/setting" blank_end=" " :count="product ? product.length : 0" />
    <div>
      <CalendarHeader v-if="!isMobile" />
      <div class="card-container">
        <v-card class="card-left" v-if="isMobile ? (currentView === 'product' ? true : false) : true">
          <template v-slot:title>
            <div class="card-title-text title none">
              Product
              <div class="-round-indicator">
                <span class="-round-indicator-text">
                  {{ product ? product.length : 0 }}
                </span>
              </div>
            </div>
          </template>
          <v-card-text>
            <div class="search-container">
              <input placeholder="Search ..." type="search" v-model="searchTerm" @input="searchProd()" />
              <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
            </div>
            <div v-if="loading_" class="ph-1 pv-1">
              <div v-for="item in Array.from({ length: 12 }, (_, index) => ({
                id: index,
              }))" class="skeleton skeleton-text skeleton-text__body"></div>
            </div>
          </v-card-text>
          <div class="left-card-container">
            <div class="client-list-container">
              <v-list-item v-ripple class="client-list-item"
                :class="item?.id === activeValue && !isMobile && 'left-list-selected'" v-for="item in Object.values(filterdProducts).length
                  ? filterdProducts
                  : product" :key="item.id" @click=" currentViewUpdate(), getSelectProduct(item.id)">
                <div class="client-list divider">
                  <div>
                    <h3 class="item__name capitalize-first">{{ item.name }}</h3>
                    <ul class="d-flex align-center list-unstyled">
                      <li class="capitalize-first">{{ item.brand }}</li>
                    </ul>
                    <ul>
                    </ul>
                  </div>
                  <h2 class="blue-font d-flex align-center">
                    {{ businessState?.currency }}{{ item.unit_price }}
                    <v-icon class="hide-desktop">mdi-chevron-right</v-icon>
                  </h2>
                </div>
              </v-list-item>
              <v-list-item v-if="product.length === 0">
                <h3 v-if="!loading_" class="client-name text-center">
                  No Product Found
                </h3>
              </v-list-item>
            </div>
            <NuxtLink to="/product/add-product" v-if="isPermissionGrantHandler('add_product')">
              <v-btn class="fab-icon visible-desktop" color="#002478" icon="mdi-plus"></v-btn>
            </NuxtLink>
          </div>
        </v-card>
        <v-card class="card-right" :class="isMobile ? (currentView === 'product-details' ? 'active' : '') : true
          " v-if="selectedProduct">
          <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" blank_end=" " />
          <div v-if="productLoading" class="loader-container">
            <v-progress-circular color="#002478" indeterminate />
          </div>
          <div v-else>
            <div class="top d-flex justify-space-between">
              <div></div>
              <div class="product-box">
                <div class="card-title-text product-tittle-text">
                  <div class="capitalize-first">{{ selectedProduct.name }}</div>
                </div>
                <p class="price-head text-center">
                  <span>{{ businessState?.currency }}{{ selectedProduct.unit_price }}</span>/unit
                </p>
              </div>
              <div>
                <NuxtLink to="">
                  <v-btn class="client-edit product-edit-btn" @click="editProductHandler"
                    v-if="isPermissionGrantHandler('edit_product')">
                    <v-icon icon="mdi-pencil" size="22" color="#002478"></v-icon>
                  </v-btn>
                </NuxtLink>
              </div>
            </div>
            <v-tabs v-model="tab" class="border-t mt-4">
              <v-tab value="one">Details</v-tab>
              <v-tab value="two" v-if="selectedProduct.track_inventory == '1'">Inventory</v-tab>
            </v-tabs>
            <v-window v-model="tab">
              <v-window-item value="one">
                <div class="location">
                  <div class="location_spacing">
                    <div>
                      <p class="brand__name">Brand Name</p>
                      <h3 class="brand__item capitalize-first">{{ selectedProduct.brand }}</h3>
                    </div>
                    <div>
                      <p class="brand__name">Category</p>
                      <h3 class="brand__item">
                        {{ selectedProduct.category.category_name }}
                      </h3>
                    </div>
                    <div>
                      <p class="brand__name">Unit Price</p>
                      <h3 class="brand__item">
                        {{ businessState?.currency }}{{ selectedProduct.unit_price }}
                      </h3>
                    </div>
                    <div>
                      <p class="brand__name">Purchase Cost</p>
                      <h3 class="brand__item">
                        {{ businessState?.currency }}{{ selectedProduct.purchase_cost }}
                      </h3>
                    </div>

                    <div>
                      <p class="brand__name">Track Inventory</p>
                      <h3 class="brand__item">
                        {{
                          selectedProduct.track_inventory == "1" ? "Yes" : "No"
                        }}
                      </h3>
                    </div>
                    <div>
                      <p class="brand__name">Commission Enabled</p>
                      <h3 class="brand__item">
                        {{
                          selectedProduct.calculate_commission == "1"
                            ? "Yes"
                            : "No"
                        }}
                      </h3>
                    </div>
                    <div>
                      <p class="brand__name">Assign Staff to sale</p>
                      <h3 class="brand__item">
                        {{
                          selectedProduct.assign_staff_for_sale == "1"
                            ? "Yes"
                            : "No"
                        }}
                      </h3>
                    </div>
                    <div>
                      <p class="brand__name">Automatically add to new sale</p>
                      <h3 class="brand__item">
                        {{
                          selectedProduct.auto_add_to_new_sale == "1"
                            ? "Yes"
                            : "No"
                        }}
                      </h3>
                    </div>
                  </div>
                </div>
              </v-window-item>

              <v-window-item value="two">
                <div class="tab_two align-center mt-4 padding border-t border-b">
                  <div class="location-box">
                    <LocationModal class="my-loc" @getSelectedLoctionEmit="getSelectedLoctionEmit" />
                  </div>
                  <div class="d-flex align-center justify-space-between mt-4 stock-unit">
                    <div>
                      <p class="brand__name">Stock - {{ getStockById().name }}</p>
                      <h2 class="font-color">{{ getStockById().qty }} Units</h2>
                    </div>
                  </div>
                  <div class="justify-space-between pt-4 add-change">
                    <v-menu v-if="isPermissionGrantHandler('update_inventory')">
                      <template v-slot:activator="{ props }">
                        <v-btn v-bind="props" class="dropdown flex-1" style="
                            border: 1px solid #002478;
                            justify-content: space-between;
                            width: 18rem;
                          "><v-icon>mdi-plus-circle-outline</v-icon>
                          <p>Add New Change</p>
                          <v-icon>mdi-chevron-down</v-icon>
                        </v-btn>
                      </template>
                      <v-list>
                        <v-list-item>
                          <v-list-item-title @click="selectedMenu = '0'">Received Stock</v-list-item-title>
                          <v-list-item-title @click="selectedMenu = '1'">Recount</v-list-item-title>
                          <v-list-item-title @click="selectedMenu = '2'">Professional Use</v-list-item-title>
                          <v-list-item-title @click="selectedMenu = '3'">Other</v-list-item-title>
                        </v-list-item>
                      </v-list>
                    </v-menu>

                    <v-menu v-if="!isPermissionGrantHandler('update_inventory')">
                      <template v-slot:activator="{ props }">
                        <v-btn v-bind="props" class="dropdown flex-1" style="
                            border: 1px solid #002478;
                            background-color: grey;
                            color: black;
                            justify-content: space-between;
                            width: 18rem;
                          "><v-icon>mdi-plus-circle-outline</v-icon>
                          <p>Add New Change</p>
                          <v-icon>mdi-chevron-down</v-icon>
                        </v-btn>
                      </template>
                    </v-menu>
                  </div>
                </div>

                <v-table class="text-center product-table">
                  <thead>
                    <tr>
                      <th class="text-center font-weight-bold">Date</th>
                      <th class="text-center font-weight-bold">Type</th>
                      <th class="text-center font-weight-bold">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="h in history.slice().reverse()" :key="h.id">
                      <td>{{ h.date }}</td>
                      <td>{{ getHistoryType(h.history_type) }}</td>
                      <td>
                        {{ getHistorySymbol(h.history_type) }} {{ h.change }}
                      </td>
                    </tr>
                  </tbody>
                  <div style="height: 30vh; min-width: 5vw;"></div>
                </v-table>
              </v-window-item>
            </v-window>
            <NuxtLink to="/product/add-product" v-if="isPermissionGrantHandler('add_product')">
              <v-btn class="fab-icon hide-desktop" color="#002478" icon="mdi-plus"></v-btn>
            </NuxtLink>
          </div>
        </v-card>
        <v-card class="card-right pa-4" :class="isMobile ? (currentView === 'view-client' ? 'active' : '') : true
          " v-if="!selectedProduct">
          <div class="top">
            <div>
              <div v-if="loading_" class="ph-1 pv-1">
                <div v-for="item in Array.from({ length: 12 }, (_, index) => ({
                  id: index,
                }))" class="skeleton skeleton-text skeleton-text__body"></div>
              </div>
              <div v-if="!loading_" :class="loading_ || productLoading && 'loading-none'" class="No-Discount">
                <EmptyPage image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/shop.png"
                  text="No products in this category. Tap on “+” button to add one." />
              </div>
            </div>
          </div>
        </v-card>
      </div>
    </div>
    <div class="side-bar-container select-appointment-sidebar" v-if="editProduct && editSelectedProduct"
      style="z-index: 1111;">
      <v-form @submit.prevent="updateProductHandler">
        <v-card>
          <div class="sidebar-header">
            <v-icon icon="mdi-close" size="24" color="#566A7F" @click="editProduct = false"></v-icon>
            <p class="card-title-text">Edit Product</p>
            <p></p>
          </div>
          <div class="sidebar-card-content">
            <div class="sidebar-card-main mt-2">
              <v-text-field label="Product Name" placeholder="Bright Blonde Conditioner" class="mb-4 mt-4"
                v-model.trim="editSelectedProduct.name" variant="outlined"></v-text-field>
              <v-text-field label="Brand Name" placeholder="Oribe" class="mb-4" v-model.trim="editSelectedProduct.brand"
                variant="outlined"></v-text-field>
              <v-select label="Category" class="mb-4" v-model.number="editSelectedProduct.category_id"
                :items="productCategory" item-title="category_name" item-value="id" variant="outlined"></v-select>
              <v-text-field :prefix="businessState?.currency" label="Unit Price" placeholder="$100" variant="outlined"
                v-model.number="editSelectedProduct.unit_price"></v-text-field>
              <div class="text-center">
                <v-switch class="tax custom-switch" label="Charge Tax" v-model.number="editSelectedProduct.charge_tax"
                  :true-value="1" :false-value="0" inset color="#00be70"></v-switch>
              </div>
              <v-text-field :prefix="businessState?.currency" label="Purchase Cost" placeholder="$75" variant="outlined"
                v-model.number="editSelectedProduct.purchase_cost"></v-text-field>
              <div class="text-center">
                <v-switch label="Track Inventory" class="mb-8 tax custom-switch"
                  v-model.number="editSelectedProduct.track_inventory" :true-value="1" :false-value="0" inset
                  color="#00be70"></v-switch>
              </div>
              <v-text-field label="SKU" placeholder="Enter the SKU (optional)" class="mb-4"
                v-model.number="editSelectedProduct.SKU" variant="outlined"></v-text-field>
              <v-text-field label="Barcode" placeholder="Enter the UPC Barcode (optional)" class="mb-4"
                v-model="editSelectedProduct.barcode" variant="outlined"></v-text-field>
              <v-text-field label="Description" placeholder="Enter the description (optional)" class="mb-4"
                v-model.number="editSelectedProduct.discription" variant="outlined"></v-text-field>
              <v-switch class="tax custom-switch" label="Calculate commission for sales"
                v-model.number="editSelectedProduct.calculate_commission" v-on:change="updateSalesSelection()"
                :true-value="1" :false-value="0" inset color="#00be70"></v-switch>
              <v-switch label="Assign staff to sale" class="mb-8 tax custom-switch"
                v-model.number="editSelectedProduct.assign_staff_for_sale" :true-value="1" :false-value="0"
                :disabled="editSelectedProduct.calculate_commission === 1" inset color="#00be70"></v-switch>
              <v-switch class="tax custom-switch" label="Consider as sales revenue in reports"
                v-model.number="editSelectedProduct.consider_as_sale_in_report" :true-value="1" :false-value="0" inset
                color="#00be70"></v-switch>
              <v-switch class="tax custom-switch" label="Automatically add to all new sales"
                v-model.number="editSelectedProduct.auto_add_to_new_sale" :true-value="1" :false-value="0" inset
                color="#00be70"></v-switch>
            </div>
          </div>
        </v-card>
        <div class="select-service-btn-container both-btn">
          <v-btn class="select-service-btn btn-border red-border" @click="deleteProductHandler"
            v-if="isPermissionGrantHandler('delete_product')">
            <p class="delete-btn">Delete</p>
          </v-btn>
          <v-btn color="#002478" class="select-service-btn save-btn" type="submit">
            <p class="btn-containined">Save</p>
          </v-btn>
        </div>
      </v-form>
    </div>

    <div class="side-bar-container select-appointment-sidebar" v-if="selectedMenu === '0' ||
      selectedMenu === '1' || selectedMenu === '2' || selectedMenu === '3'">
      <v-form @submit.prevent="AddProductQuantityHandler">
        <v-card>
          <div class="sidebar-header">
            <v-icon icon="mdi-close" size="24" color="#566A7F" @click="selectedMenu = null"></v-icon>
            <p class="card-title-text" v-if="selectedMenu === '0'">Received Stock</p>
            <p class="card-title-text" v-if="selectedMenu === '1'">Recount</p>
            <p class="card-title-text" v-if="selectedMenu === '2'">Professional Use</p>
            <p class="card-title-text" v-if="selectedMenu === '3'">Other</p>
            <p></p>
          </div>
          <div class="sidebar-card-content">
            <div class="sidebar-card-main mt-2">
              <v-text-field type="number" label="Units Received" placeholder="Enter Number of additional units"
                class="mb-4 mt-4" v-if="selectedMenu === '0'" v-model.number="createProductInfo.change"
                variant="outlined"></v-text-field>

              <v-text-field type="number" label="New Inventory Stock" placeholder="Enter the new total number of units"
                class="mb-4 mt-4" v-if="selectedMenu === '1'" v-model.number="createProductInfo.change"
                variant="outlined"></v-text-field>

              <v-text-field type="number" label="Units used" placeholder="Enter the number of units used"
                class="mb-4 mt-4" v-if="selectedMenu === '2'" v-model.number="createProductInfo.change"
                variant="outlined"></v-text-field>

              <v-text-field type="number" label="Stock Change" placeholder="e.g. 1 or -1" class="mb-4 mt-4"
                v-if="selectedMenu === '3'" v-model.number="createProductInfo.change" variant="outlined"></v-text-field>

              <v-text-field label="Description" placeholder="e.g. return" class="mb-4 mt-4" v-if="selectedMenu === '3'"
                v-model.number="createProductInfo.discription" variant="outlined"></v-text-field>

            </div>
          </div>
        </v-card>
        <div class="select-service-btn-container both-btn">
          <v-btn color="#002478" class="select-service-btn save-btn_" type="submit">
            <p>Save</p>
          </v-btn>
        </div>
      </v-form>
    </div>
    <ToastModal />
  </div>
</template>

<script setup>
import ToastModal from "@/components/toast-modal";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import LocationModal from "@/components/reusable/location-modal.vue";
import EmptyPage from "~/components/reusable/emptyPage.vue";
const toasterStore = useToasterStore();
import { isMobileFun } from "@/utils/isMobile";
import { useToasterStore } from "@/store/toaster";
import { useLocationStore } from "@/store/location";

useHead({ title: "Product" });

const { getProductList, getProductById, updateProduct, deleteProduct, AddProductQuantity } = useProduct();
const { ProductCategory } = useProductCategories();
// const { getLocations } = useLocation();
const locationStore = useLocationStore();
const isMobile = isMobileFun();

const businessState = ref('');
const product = ref([]);
const allProduct = ref([]);
const filterdProducts = ref([]);
const searchTerm = ref("");
const selectedProduct = ref(null);
const selectedMenu = ref(null);
const editSelectedProduct = ref(null);
const editProduct = ref(false);
const tab = ref(null);
const currentView = ref("product");
// const locations = ref([]);
const productCategory = ref([]);
const selectedLoc = ref(null);
const history = ref([]);
const loading_ = ref(false);
const productLoading = ref(false);
const activeValue = ref(1)
const createProductInfo = ref({
  discription: "",
  change: "",
});

const locations = computed(() => locationStore.locations.filter(loc => loc.status == 1));

const currentViewUpdate = () => {
  if (currentView.value == "product-details") {
    currentView.value = "product";
  } else {
    currentView.value = "product-details";
  }
}

const searchProd = () => {
  if (searchTerm.value.length > 0) {
    let keyword = searchTerm.value.toLowerCase();
    filterdProducts.value = product.value.filter(({ name }) =>
      name.toLowerCase().includes(keyword)
    );

    // If no matches found, set to empty array
    if (filterdProducts.value.length === 0) {
      filterdProducts.value = [];
      product.value = [];
    }
  } else {
    // Reset to all products if search term is empty
    filterdProducts.value = allProduct.value;
    product.value = allProduct.value;
  }
};

const getHistoryType = (type) => {
  let out = "";
  if (type == "0") {
    out = "Received Stock";
  } else if (type == "1") {
    out = "Recount";
  } else if (type == "2") {
    out = "Professional Use";
  } else if (type == "3") {
    out = "Other";
  } else if (type == "4") {
    out = "Sale";
  }
  return out;
};

const getHistorySymbol = (type) => {
  if (type == 0) {
    return "+";
  } else if (type == "1") {
    return "";
  } else if (type == "2") {
    return "-";
  } else if (type == "3") {
    return "";
  } else if (type == "4") {
    return "-";
  }
};

/* Get Location List Function */
// const getAllLocations = async () => {
  // const { data } = await getLocations();
  // locations.value = [];
  // data.forEach((l) => {
  //   if (l.status == 1) {
  //     locations.value.push(l);
  //   }
  // });
  // selectedLoc.value = data[0].id;
// };

const updateSalesSelection = () => {
  editSelectedProduct.value.assign_staff_for_sale = 1;

};
const editProductHandler = async () => {
  editSelectedProduct.value = selectedProduct.value;

  editSelectedProduct.value.charge_tax = parseInt(
    editSelectedProduct.value.charge_tax
  );
  editSelectedProduct.value.track_inventory = parseInt(
    editSelectedProduct.value.track_inventory
  );
  editSelectedProduct.value.calculate_commission = parseInt(
    editSelectedProduct.value.calculate_commission
  );
  editSelectedProduct.value.assign_staff_for_sale = parseInt(
    editSelectedProduct.value.assign_staff_for_sale
  );
  editSelectedProduct.value.charge_tax = parseInt(
    editSelectedProduct.value.charge_tax
  );
  editSelectedProduct.value.consider_as_sale_in_report = parseInt(
    editSelectedProduct.value.consider_as_sale_in_report
  );
  editSelectedProduct.value.auto_add_to_new_sale = parseInt(
    editSelectedProduct.value.auto_add_to_new_sale
  );
  editProduct.value = true;
};


/* Functions:: Product Category List */
const getProductCategoryHandler = async () => {
  const { data } = await ProductCategory();
  productCategory.value = data;
};

/* Get Product List Function */
const getProductHandler = async () => {
  loading_.value = true;
  const { data } = await getProductList();
  product.value = data;
  allProduct.value = data;
  loading_.value = false;
  getSelectProduct(data?.[0]?.id);
};

/* Function:: Select Product */
const getSelectProduct = async (id, fetchAgain = false) => {
  if (id === selectedProduct?.value?.id && !fetchAgain) return;
  activeValue.value = id;
  productLoading.value = true;
  const { data } = await getProductById(id);
  productLoading.value = false;
  selectedProduct.value = data;
  selectedProduct.value.inventoryByLoc = [];
  const tempLoc = [];
  data.inventory.forEach((l) => {
    if (l.location.status == 1) {
      tempLoc.push(l.location.id);
      selectedProduct.value.inventoryByLoc.push(l);
    }
  });
  locations.value.forEach((l) => {
    if (!tempLoc.includes(l.id)) {
      selectedProduct.value.inventoryByLoc.push({
        id: l.id,
        location: { id: l.id, name: l.name, status: l.status },
        stock_amount: 0,
      });
    }
  });
  getHistoryByLocation();
};

const getSelectedLoctionEmit = (ev) => {
  selectedLoc.value = ev;
  getHistoryByLocation();
  locationStore.locationId = selectedLoc.value;
}

const getStockById = () => {
  let loc = {
    name: '',
    qty: ''
  };
  selectedProduct.value.inventoryByLoc.forEach(e => {
    if (e.location.id == selectedLoc.value) {
      loc = {
        name: e.location.name,
        qty: e.stock_amount
      }
    }
  })
  return loc;
}

const getHistoryByLocation = () => {
  history.value = [];
  selectedProduct.value.histories.forEach((e) => {
    if (e.location_id == selectedLoc.value) {
      history.value.push(e);
    }
  });
};

/* Functions:: Update Product */
const updateProductHandler = async () => {
  if (!editSelectedProduct.value.name) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    return;
  }
  editSelectedProduct.value.product_id = editSelectedProduct.value.id;
  const { status } = await updateProduct(editSelectedProduct.value);

  if (status) {
    editProduct.value = false;
    getSelectProduct(editSelectedProduct.value.id);
    
    const updateInList = (list) => {
      const index = list.findIndex(p => p.id === editSelectedProduct.value.id);
      if (index !== -1) {
        list[index] = { ...list[index], ...editSelectedProduct.value };
      }
    };
    updateInList(product.value);
    updateInList(allProduct.value);
    editSelectedProduct.value = null;
    
    toasterStore.success({ text: "Product Updated Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
};

/* Functions:: Delete Product */
const deleteProductHandler = async () => {
  const { status } = await deleteProduct(selectedProduct.value.id);
  if (status) {
    editProduct.value = false;
    editSelectedProduct.value = null;
    selectedProduct.value = null;
    getProductHandler();
    toasterStore.success({ text: "Product Deleted Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
};

/* Functions:: Add Quantity */
const AddProductQuantityHandler = async () => {
  let prepData = {
    product_id: selectedProduct.value.id,
    location_id: selectedLoc.value,
    history_type: selectedMenu.value,
    stock_amount: createProductInfo.value.change,
    discription: createProductInfo.value.discription,
  };
  const { status } = await AddProductQuantity(prepData);
  if (status) {
    selectedMenu.value = null;
    createProductInfo.value = {
      discription: "",
      change: "",
    };
    getSelectProduct(selectedProduct.value.id, true);
    toasterStore.success({ text: "Product Quantity Added Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
};

onBeforeMount(async () => {
  getProductHandler();
  // getAllLocations();
  getProductCategoryHandler();
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
});

watch(locations, (newLocations) => {
  if (newLocations.length > 0 && !selectedLoc.value) {
    // Set default selected location when locations are loaded
    selectedLoc.value = newLocations[0].id;
  }
}, { immediate: true });
</script>

<style scoped src="../client/client.css" />
<style scoped src="../setting/location/location.css" />
<style scoped src="./product.css" />
<style scoped src="../setting/resource/resource.css" />
<style scoped>
.v-input--density-default {
  flex: none !important;
}

:deep(.v-list-item-title) {
  cursor: pointer;
}

.red-border {
  margin-left: 0 !important;
}

.loading-none {
  display: none;
}

.text-center {
  align-self: flex-start;
}

.No-Discount {
  margin-left: -8%;
  margin-top: 20%;
  padding: 0 15rem;
}

.sidebar-card-main {
  display: flex;
  flex-direction: column;
}

.client-list-container {
  padding: 1rem;
}

.client-list {
  justify-content: space-between;
}

.client-list-item {
  padding: 0.6rem;
  margin-bottom: 2rem;
  border-radius: 1rem;
  box-shadow: 0px 1px 4px 0px rgba(0, 0, 0, 0.25);
}

.divider {
  padding: 0.5rem 0;
}

.top {
  border-bottom: none !important;
  padding: 2rem 1rem 1rem 1rem !important;
}

.padding {
  padding: 1.5rem;
}

.save-btn_ {
  width: 100% !important;
}

.tab_two {
  display: grid;
  grid-template-columns: 2fr 2fr 2fr;
}

.stock-unit {
  padding: 1.5rem;
}

.sidebar-card-main {
  padding: 0 2rem 2rem 2rem;
  height: calc(100vh - 10rem);
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

.custom-switch {
  align-self: flex-start;
}

@media (max-width: 950px) {
  .card-container {
    margin-top: 0 !important;
  }

  .card-left {
    margin-top: 4rem;
  }

  .product-box {
    margin-top: 4rem;
  }

  .header-container {
    z-index: 0 !important;
  }

  .both-btn .btn-border {
    margin-right: 0 !important;
  }

  :deep(.save-btn_ .v-btn) {
    width: 100% !important;
  }

  .visible-desktop {
    display: block !important;
  }

  .tab_two {
    grid-template-columns: 1fr 1fr;
  }

  .stock-unit {
    padding: 0;
    margin-left: auto;
  }

  .add-change {
    grid-column: 1/3;
    margin-left: auto;
  }

  .select-appointment-sidebar .sidebar-card-main {
    height: calc(100vh - 9rem) !important;
  }

  .delete-btn {
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-bold);
  }
}
</style>