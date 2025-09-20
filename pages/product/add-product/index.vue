<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <Header fromPage="Product" title="Add New Product" subtitle="" btnContained="Save" btnContainedType="sumbit"
      toPage="/Product" :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" />
    <MobileHeader title="Add New Product" fromPage="/product" blank=" " />
    <div class="card-container">
      <div class="card-main">
        <div class="content-container">
          <div class="info-left none">
            <h5>Basic Product details</h5>
            <p>Choose the name, price and general details of this product.</p>
          </div>
          <v-card class="input-card">
            <div class="input-container mtInput">
              <v-text-field class="details-input mb-4" density="comfortable" color="#002478" label="Product Name"
                v-model.trim="createProductInfo.name" :rules="[(v) => !!v || 'Name is required']"
                variant="outlined"></v-text-field>
              <v-text-field class="details-input mb-4" density="comfortable" color="#002478" label="Brand Name"
                v-model.trim="createProductInfo.brand" :rules="[(v) => !!v || 'Field is required']"
                variant="outlined"></v-text-field>
            </div>
            <div class="input-container">
              <v-select class="details-input" density="comfortable" :items="productCategory" item-title="category_name"
                item-value="id" label="Category" color="#002478" v-model.number="createProductInfo.category_id"
                :rules="[(v) => !!v || 'Field is required']" variant="outlined"></v-select>
              <v-select class="details-input none visible-none" density="comfortable" :items="['Category']"
                label="Category" color="#002478" variant="outlined"></v-select>
            </div>
            <p class="blue-color mt-4 cursor-pointer underline" @click="pageType = 1">
              Manage Category
            </p>
            <div class="input-container mt-4">
              <v-text-field :prefix="businessState?.currency" class="details-input" density="comfortable"
                color="#002478" label="Purchase Cost" v-model.number="createProductInfo.purchase_cost"
                :rules="[(v) => !!v || 'Field is required']" variant="outlined"></v-text-field>
              <v-text-field :prefix="businessState?.currency" class="details-input" density="comfortable"
                color="#002478" label="Unit Price" v-model.number="createProductInfo.unit_price"
                :rules="[(v) => !!v || 'Field is required']" variant="outlined"></v-text-field>
            </div>
            <div class="input-container switch-container">
              <div class="flex-grow-1">
                <v-switch label="Charge Tax" v-model.number="createProductInfo.charge_tax" :true-value="1"
                  :false-value="0" inset color="#00be70" class="tax custom-switch"></v-switch>
                <v-text-field class="details-input mb-4" density="comfortable" color="#002478" label="SKU"
                  v-model.number="createProductInfo.SKU" variant="outlined"></v-text-field>
              </div>
              <div class="flex-grow-1">
                <v-switch label="Track Inventory" v-model.number="createProductInfo.track_inventory" :true-value="1"
                  :false-value="0" inset color="#00be70" class="tax custom-switch"></v-switch>
                <v-text-field class="details-input mb-4" density="comfortable" color="#002478" label="Barcode"
                  v-model.number="createProductInfo.barcode" variant="outlined"></v-text-field>
              </div>
            </div>

            <div class="input-container">
              <v-textarea class="details-input mb-4" density="comfortable" color="#002478" label="Description"
                v-model.trim="createProductInfo.discription" variant="outlined"></v-textarea>
            </div>
          </v-card>
        </div>
        <div class="content-container pb-4">
          <div class="info-left"></div>
          <v-card class="input-card">
            <div class="d-flex align-center justify-space-between switch-container">
              <div class="flex-grow-1">
                <v-switch label="Calculate commission for sales" v-model.number="createProductInfo.calculate_commission"
                  v-on:change="updateSalesSelection()" :true-value="1" :false-value="0" inset color="#00be70"
                  class="tax custom-switch"></v-switch>
                <v-switch label="Assign staff to sale" v-model.number="createProductInfo.assign_staff_for_sale"
                  :true-value="1" :false-value="0" :disabled="isDiabled" inset color="#00be70"
                  class="tax custom-switch"></v-switch>
              </div>
              <div class="flex-grow-1">
                <v-switch label="Consider as sales revenue in reports"
                  v-model.number="createProductInfo.consider_as_sale_in_report" :true-value="1" :false-value="0" inset
                  color="#00be70" class="tax custom-switch"></v-switch>
                <v-switch label="Automatically add to all new sales"
                  v-model.number="createProductInfo.auto_add_to_new_sale" :true-value="1" :false-value="0" inset
                  color="#00be70" class="tax custom-switch"></v-switch>
              </div>
            </div>
          </v-card>
        </div>
      </div>
    </div>
    <!------------------------------manage product---------------------->
    <div class="side-bar-container manage-product-sidebar" v-if="pageType === 1">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="pageType = 0"></v-icon>
          <p class="card-title-text">Manage Categories</p>
          <p></p>
        </div>
        <div class="sidebar-card-content">
          <div class="sidebar-card-main mt-8">

            <ul class="manage-product">
              <li @click="editCategoryInfo(product.id)" v-for="product in productCategory" :key="product.id">
                <p>{{ product.category_name }}</p>
                <v-icon>mdi-chevron-right</v-icon>
              </li>
            </ul>
            <div class="no-category-item" v-if="!productCategory?.length > 0">
              <img src="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/bag-cross.png" alt=""
                style="height: 12.5rem;width: 12.5rem;">
              <div class="add-ontext">No Add-ons Added Yet!</div>
              <p class="add-ondescrip">Create add-ons and other then together with your services</p>
            </div>
            <h3 class="blue-font text-center cursor-pointer" style="margin-top: 2rem" @click="pageType = 2"
              v-if="isPermissionGrantHandler('add_product_category')">
              <v-icon>mdi-plus-circle-outline</v-icon> Add New Category
            </h3>
          </div>
        </div>
      </v-card>
    </div>
    <!------------------------------add category---------------------->
    <div class="side-bar-container manage-product-sidebar" v-if="pageType === 2">
      <v-form @submit.prevent="createCategoryHandler">
        <v-card>
          <div class="sidebar-header">
            <v-icon icon="mdi-close" size="24" color="#566A7F" @click="pageType = 1"></v-icon>
            <p class="card-title-text">Add Categories</p>
            <p></p>
          </div>
          <div class="sidebar-card-content">
            <div class="sidebar-card-main mt-8">
              <v-text-field class="details-input mb-4 pt-2" density="comfortable"
                placeholder="Enter product category name" v-model="productCategoryInfo.category_name" color="#002478"
                label="Product Category Name" :rules="[(v) => !!v || 'Field is required']"
                variant="outlined"></v-text-field>
              <div class="d-flex align-start">
                <v-switch v-model.number="productCategoryInfo.category_type" :true-value="1" :false-value="0" inset
                  color="#00be70" class="custom-switch">
                </v-switch>
                <div class="ml-16 font-color switch-data">
                  <h3>Non-retail products</h3>
                  <p>
                    Products will not be available during checkout, unless the
                    staff member has the “Can sell non-retail products”
                    permission enabled
                  </p>
                </div>
              </div>
            </div>
          </div>
        </v-card>
        <div class="select-service-btn-container both-btn">
          <v-btn class="select-service-btn btn-border" @click="pageType = 1">
            <p class="delete">Cancel</p>
          </v-btn>
          <v-btn color="#002478" class="select-service-btn" type="submit">
            <p class="btn-containined">Save</p>
          </v-btn>
        </div>
      </v-form>
    </div>
    <!------------------------------update category---------------------->
    <div class="side-bar-container manage-product-sidebar" v-if="pageType === 3">
      <v-form @submit.prevent="updateCategoryHandler">
        <v-card>
          <div class="sidebar-header">
            <v-icon icon="mdi-close" size="24" color="#566A7F" @click="pageType = 1"></v-icon>
            <p class="card-title-text">Update Categories</p>
            <p></p>
          </div>
          <div class="sidebar-card-content">
            <div class="sidebar-card-main mt-8">
              <div class="d-flex justify-space-between flex-column height-100">
                <div>
                  <v-text-field class="details-input mb-4 pt-2" density="comfortable"
                    placeholder="Enter product category name" v-model="productCategoryInfo.category_name"
                    color="#002478" label="Product Category Name" :rules="[(v) => !!v || 'Field is required']"
                    variant="outlined"></v-text-field>
                  <div class="d-flex align-start">
                    <v-switch v-model.number="productCategoryInfo.category_type" :true-value="1" :false-value="0" inset
                      color="#00be70" class="custom-switch">
                    </v-switch>
                    <div class="ml-16 font-color switch-data">
                      <h3>Non-retail products</h3>
                      <p>
                        Products will not be available during checkout, unless
                        the staff member has the “Can sell non-retail products”
                        permission enabled
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </v-card>
        <div class="select-service-btn-container both-btn">
          <v-btn class="select-service-btn btn-border delete-btn" @click="pageType = 4"
            v-if="isPermissionGrantHandler('delete_product_category')">
            <p class="delete">Delete Category</p>
          </v-btn>
          <v-btn class="select-service-btn btn-border mr-4" style="background-color: grey; color: black;"
            v-if="!isPermissionGrantHandler('delete_product_category')">
            <p class="delete">Delete Category</p>
          </v-btn>
          <v-btn color="#002478" class="select-service-btn" type="submit"
            v-if="isPermissionGrantHandler('edit_product_category')">
            <v-progress-circular v-if="isSubmitting" color="#fff" indeterminate size="20" />
            <p class="btn-containined" v-else>Save</p>
          </v-btn>
        </div>
      </v-form>
    </div>
    <!------------------------------ Warning for delete category--------->
    <div class="side-bar-container sale-sidebar appointment-sidebar edit-item-sidebar" v-if="pageType === 4">
      <v-card>
        <div class="sidebar-card-content">
          <div class="sidebar-card-main cancel-sale-container"
            style="display: flex;flex-direction: column; align-items: center;justify-content: center;gap:2rem">
            <div v-html="IConfirm" />
            <div class="cancel-text-container_" style="text-align: center;">
              <h4>Delete Product Category ? </h4>
              <p>
                Deleting category may lead to deleting related products. Do you want to continue?
              </p>
            </div>
          </div>
        </div>
      </v-card>
      <div class="select-service-btn-container">
        <v-btn @click="pageType = 3" color="#002478" class="select-service-btn" variant="outlined">
          <p class="delete_text" style="color:rgb(0, 36, 120)">
            Go Back
          </p>
        </v-btn>
        <v-btn @click="deleteCategoryHandler()" color="#002478" class="select-service-btn">
          <p style="color: white;">
            Continue
          </p>
        </v-btn>
      </div>
    </div>
    <div class="Save hide-desktop">
      <v-btn class="btn-containined">
        <span class="btn-containined">Save</span>
      </v-btn>
    </div>
    <ToastModal />
  </v-form>
</template>

<script setup>
import ToastModal from "@/components/toast-modal";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import { IConfirm } from "~/assets/svg/svgs";
import { useToasterStore } from "@/store/toaster";

definePageMeta({ layout: false });
useHead({ title: "Product/Add Product" });

const { ProductCategory, createProductCategory, updateProductCategory, deleteProductCategory } = useProductCategories();
const { createProduct } = useProduct();
const { $router } = useNuxtApp();
const toasterStore = useToasterStore();

const businessState = ref('');
const isSubmitting = ref(false);
const pageType = ref(0);
let productCategory = ref([]);
let selectedProductId = ref(0);
const isLoading = ref(false);
const isDiabled = ref(false);
const productCategoryInfo = ref({
  category_name: "",
  category_type: 0,
});
const createProductInfo = ref({
  name: "",
  category_id: "",
  brand: "",
  unit_price: "",
  purchase_cost: "",
  SKU: "",
  barcode: "",
  charge_tax: 0,
  assign_staff_for_sale: 0,
  track_inventory: 0,
  consider_as_sale_in_report: 0,
  calculate_commission: 0,
  auto_add_to_new_sale: 0,
  discription: "",
});

/* Functions:: Product Category List */
const getProductCategoryHandler = async () => {
  const { data } = await ProductCategory();
  productCategory.value = data;
  if (data.length > 0) {
    createProductInfo.value.category_id = Number(data[0]?.id);
  }
};

const updateSalesSelection = () => {
  createProductInfo.value.assign_staff_for_sale = 1;
  if (createProductInfo.value.calculate_commission === 1) {
    isDiabled.value = true;
  } else {
    isDiabled.value = false;
  }
};

/* Functions:: Create Product Category */
const createCategoryHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  if (!productCategoryInfo.value.category_name) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }
  const { status } = await createProductCategory(productCategoryInfo.value);
  if (status) {
    pageType.value = 1;
    productCategoryInfo.value = {
      category_name: "",
      category_type: 0,
    };
    getProductCategoryHandler();
    toasterStore.success({ text: "Product Category Created Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

/* Functions:: Edit Product Category */
const editCategoryInfo = async (id) => {
  pageType.value = 3;
  productCategory.value.forEach((e) => {
    if (e.id === id) {
      selectedProductId.value = id;
      productCategoryInfo.value = {
        category_name: e.category_name,
        category_type: parseInt(e.category_type),
      };
    }
  });
};

/* Functions:: Update Product Category */
const updateCategoryHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  if (!productCategoryInfo.value.category_name) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }
  const { status } = await updateProductCategory(
    selectedProductId.value,
    productCategoryInfo.value
  );
  if (status) {
    pageType.value = 1;
    productCategoryInfo.value = {
      category_name: "",
      category_type: 0,
    };
    selectedProductId.value = 0;
    getProductCategoryHandler();
    toasterStore.success({ text: "Product Category Updated Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

/* Functions:: Delete Product Category */
const deleteCategoryHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  const { status } = await deleteProductCategory(selectedProductId.value);
  if (status) {
    pageType.value = 1;
    productCategoryInfo.value = {
      category_name: "",
      category_type: 0,
    };
    selectedProductId.value = 0;
    getProductCategoryHandler();
    toasterStore.success({ text: "Product Category Deleted Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

/* Functions:: Create Product Function */
const onSubmitHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  if (
    !createProductInfo.value.name ||
    !createProductInfo.value.category_id ||
    !createProductInfo.value.purchase_cost ||
    !createProductInfo.value.unit_price ||
    !createProductInfo.value.brand
  ) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }
  const { status } = await createProduct(createProductInfo.value);
  if (status) {
    toasterStore.success({ text: "Product Created Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
};

onBeforeMount(async () => {
  isLoading.value = !isLoading.value;
  getProductCategoryHandler();
  isLoading.value = !isLoading.value;

  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
});
</script>

<style scoped src="../../client/add-client/add-client.css" />
<style scoped src="../../product/product.css" />
<style scoped src="./add-product.css" />
<style scoped>
.flex-grow-1 {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.input-card {
  display: flex;
  flex-direction: column;
}

.cursor-pointer {
  align-self: flex-start;
}

.delete-btn {
  background: #fff !important;
  color: red !important;
  border: 0.1rem solid red !important;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

.no-category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  height: 50%;
}

.add-ontext {
  font-size: 2rem;
  font-weight: 500;
  color: #002478;
}

.add-ondescrip {
  font-size: 1.2rem;
  letter-spacing: .3px;
}

.v-btn {
  letter-spacing: 0 !important;
  flex: 1;
}

.delete {
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-bold);
}

@media (max-width: 950px) {
  .select-service-btn {
    padding: 0 !important;
  }

  .both-btn .v-btn {
    width: 48% !important;
  }

  .both-btn .btn-border {
    margin-right: 0 !important;
  }

  .main {
    overflow: hidden;
  }

  .Save {
    bottom: 0;
    display: block !important;
  }

  .pb-4 {
    padding-bottom: 4rem !important;
  }
}
</style>