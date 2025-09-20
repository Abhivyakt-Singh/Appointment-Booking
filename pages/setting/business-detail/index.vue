<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Setting" title="Business Settings" subtitle="Business Details" btnContained="Save"
        toPage="/setting/business-setting/" centerPage="/setting/business-setting" btnContainedType="sumbit"
        :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" />
      <MobileHeader title="Business Details" toPage="/setting/business-setting" blank_end=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container" style="position: relative;z-index: 10;">
            <div class="info-left none">
              <h5>Basic Business Details</h5>
              <p>Your business name is displayed across many areas including on your online booking profile, sales receipts and messages to clients</p>
            </div>
            <v-card class="input-card">
              <div class="avatar-container">
                <v-avatar class="profile-img " @click="$refs.fileInput.click()" v-if="!previewImage">
                  <input style="display: none" ref="fileInput" type="file" name="file-upload" accept="image/*"
                    @change="onUploadFilesHandler" />
                  <div class="image-uploader"></div>
                  <div class="upl-text">Add Image</div>
                </v-avatar>
                <div v-if="showCroppie" class="crop-box">
                  <div class="action-cropper-buttons">
                    <div class="adjust-text">Adjust Photos</div>
                    <div class="button-box">
                      <div class="button" @click="cancelCroppie">
                        <v-icon icon="mdi-delete-outline" size="22" color="#ef0909" />
                      </div>
                      <div class="button" @click.stop="cropImage">Continue</div>
                    </div>
                  </div>
                  <div class="crop-showcase">
                    <div id="croppie" />
                  </div>
                </div>
                <v-avatar class="activeprofile-img" v-if="previewImage">
                  <img :src="previewImage" alt="" class="avatar-img" />
                  <div class="activedelete-btn" @click="previewImage = ''" v-html="IDelete" />
                </v-avatar>
              </div>
              <div class="input-container">
                <v-text-field class="details-input" density="comfortable" color="#002478" v-model="businessInfo.name"
                  label="Business Name" variant="outlined" :rules="[(v) => !!v || 'Name is required']" />
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478" v-model="businessInfo.email"
                  label="Business Email" variant="outlined" dense
                  :rules="[(v) => !!v || 'Email is required']" />
                <v-text-field density="comfortable" class="details-input" color="#002478" v-model="businessInfo.phone"
                  label="Business Phone" variant="outlined"
                  :rules="[(v) => !!v || 'Phone number is required']" />
              </div>
              <div class="input-container mtInput">
                <v-select class="select-input" density="comfortable" label="Country" color="#002478" :items="[{ title: 'INDIA', value: 0 },
                { title: 'USA', value: 1 },
                { title: 'Canada', value: 2 },
                { title: 'UK', value: 3 },
                { title: 'Australia', value: 4 },
                { title: 'New Zealand', value: 5 },
                { title: 'Ireland', value: 6 },]" variant="outlined" disabled v-model="businessInfo.country"
                  :rules="[(v) => !!v || 'Country is required']" />
                <v-text-field density="comfortable" class="details-input" color="#002478" label="Address Line 1"
                  variant="outlined" v-model="businessInfo.address_line1"
                  :rules="[(v) => !!v || 'Address line 1 is required']" />
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model="businessInfo.address_line2" label="Address Line 2" variant="outlined" dense />
                <v-text-field density="comfortable" class="details-input" color="#002478" v-model="businessInfo.city"
                  label="City" variant="outlined" :rules="[(v) => !!v || 'City is required']" />
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478" v-model="businessInfo.state"
                  label="State/Province/Region" variant="outlined"
                  :rules="[(v) => !!v || 'State is required']" />
                <v-text-field density="comfortable" class="details-input" color="#002478" v-model="businessInfo.zipcode"
                  label="Zip/Postal Code" variant="outlined"
                  :rules="[(v) => !!v || 'Zipcode is required']" />
              </div>
              <div class="input-container mtInput">
                <v-select density="comfortable" class="details-input" color="#002478" v-model="businessInfo.currency"
                  label="Currency" variant="outlined" disabled="" :item="['$', 'Rs']"
                  :rules="[(v) => !!v || 'Currency is required']" />
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model="businessInfo.website_link" label="Website Link" variant="outlined"
                  :rules="[(v) => !!v || 'Website link is required']" />
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Social Link</h5>
              <p>Enter your social networking accounts and we'll help you promote your business.</p>
            </div>
            <v-card class="input-card">
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model="businessInfo.facebook_link" label="Facebook Link" variant="outlined" dense />
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model="businessInfo.instagram_link" label="Instagram" variant="outlined" />
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model="businessInfo.twitter_link" label="Twitter" variant="outlined" />
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model="businessInfo.linkedin_link" label="TikTok" variant="outlined" />
              </div>
            </v-card>
            <div class="Save">
              <v-btn class="btn-containined hide-desktop">
                <span class="btn-containined">Save</span>
              </v-btn>
            </div>
          </div>
        </div>
      </div>
      <StickyBottom />
      <ToastModal />
    </div>
  </v-form>
</template>

<script setup>
import ToastModal from "@/components/toast-modal";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import Croppie from 'croppie';
import 'croppie/croppie.css';
import { IDelete } from "~/assets/svg/svgs";
import { useToasterStore } from "@/store/toaster";

definePageMeta({ layout: false });
useHead({ title: "Setting/Business Setting/Business Details" });

const toasterStore = useToasterStore();
const { getBusiness, updateBusiness } = useBusiness();

const isLoading = ref(false);
const isSubmitting = ref(false);
const showCroppie = ref(false);
const croppieInstance = ref(null);
const currentFileIndex = ref(null);
const previewImage = ref("");
const prev = ref("");
const businessInfo = ref({
  name: "",
  address_line1: "",
  address_line2: "",
  city: "",
  state: "",
  zipcode: "",
  country: 0,
  email: "",
  phone: "",
  currency: "",
  logo: "",
  facebook_link: "",
  twitter_link: "",
  instagram_link: "",
  linkedin_link: "",
  website_link: "",
});

const onUploadFilesHandler = (event) => {
  const target = event.target;
  const files = target.files;
  if (!files || !files[0]) return;

  const file = files[0];

  // Check if the file size exceeds 1 MB
  if (file.size > 1 * 1024 * 1024) {
    toasterStore.error({ text: `Large Image ${file.name}: Please upload images smaller than 1 MB.` });
    return;
  }

  const url = URL.createObjectURL(file);
  previewImage.value = url;
  businessInfo.value.logo = file;
  currentFileIndex.value = previewImage.value.length - 1;
  showCroppieFunc(currentFileIndex.value);
};

const initCroppie = (url) => {
  nextTick(() => {
    croppieInstance.value = new Croppie(document.getElementById('croppie'), {
      url: url,
      viewport: { width: 270, height: 212, type: 'default' },
      boundary: { width: '100%', height: '100%' },
    });
  });
};

const cropImage = () => {
  croppieInstance.value.result({
    type: 'blob',
    format: 'png',
    quality: 1,
  }).then((croppedBlob) => {
    const url = URL.createObjectURL(croppedBlob);
    const file = new File([croppedBlob], `cropped_image_${currentFileIndex.value}.png`, { type: 'image/png' });

    previewImage.value = url; // Update the previewImage with the cropped image URL
    businessInfo.value.logo = file
    showCroppie.value = false;
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  });
};

const cancelCroppie = () => {
  if (currentFileIndex.value !== null) {
    // Remove the current image from previewImage and servicesInfo.value.image
    previewImage.value = '';
    currentFileIndex.value = null;
  }
  showCroppie.value = false;
  if (croppieInstance.value) {
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  }
};

const showCroppieFunc = (index) => {
  currentFileIndex.value = index;
  showCroppie.value = true;
  initCroppie(previewImage.value);
};

const onSubmitHandler = async () => {
  isSubmitting.value = !isSubmitting.value;

  if (
    !businessInfo.value.name &&
    !businessInfo.value.phone &&
    !businessInfo.value.address_line1 &&
    !businessInfo.value.email &&
    !businessInfo.value.city &&
    !businessInfo.value.zipcode &&
    !businessInfo.value.state &&
    !businessInfo.value.website_link
  ) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  if (prev.value == previewImage.value || businessInfo.value.logo == null) {
    businessInfo.value.logo = '';
  }

  businessInfo.value.business_id = businessInfo.value.id;

  const formData = new FormData();
  Object.keys(businessInfo.value).forEach((key) => {
    formData.append(key, businessInfo.value[key]);
  });

  const { status } = await updateBusiness(formData);
  if (status) {
    toasterStore.success({ text: "Business details Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

onBeforeMount(async () => {
  isLoading.value = !isLoading.value;
  const { data } = await getBusiness();
  businessInfo.value = {
    ...data,
    country: parseInt(data.country),
  };
  previewImage.value = (businessInfo.value.logo != null && businessInfo.value.logo != '') ? businessInfo.value.logo : '';
  prev.value = (businessInfo.value.logo != null && businessInfo.value.logo != '') ? businessInfo.value.logo : '';
  isLoading.value = !isLoading.value;
});
</script>

<style scoped>
@media (max-width: 950px) {
  .card-container {
    height: calc(98vh - 8rem) !important;
  }
}
</style>
<style scoped src="../../client/add-client/add-client.css" />
<style scoped src="./business-detail.css" />
<style scoped src="../location/location.css" />
<style scoped src="../business-setting/business-setting.css" />
<style>
.profile-img {
  height: 106px !important;
  width: 135px !important;
  border-radius: 10px !important;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.activedelete-btn {
  right: -3rem !important;
}

.activeprofile-img {
  height: 106px !important;
  width: 135px !important;
  border-radius: 10px !important;
}

.activeprofile-img .avatar-img {
  height: 100%;
  width: 100%;
  border-radius: 10px !important;
}

.image-uploader {
  height: 45px;
  width: 45px;
  background: url('../../../assets/images/client/image-uplo.png');
  background-size: contain;
  background-repeat: no-repeat;
}

.upl-text {
  font-weight: 500;
  font-size: 1.2rem;
  color: #AFADB6;
}

.crop-box {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  height: 100%;
  width: 100%;
  background-color: #000;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: column;
  gap: 2rem
}

.button-box {
  display: flex;
  gap: 1.5rem;
}

.adjust-text {
  font-size: 2.4rem;
  color: white;
  font-weight: 400;
  letter-spacing: 2px;
}

.crop-showcase {
  height: 70vh;
  width: 95vw;
  position: relative;
  z-index: 10;
}

.action-cropper-buttons {
  position: relative;
  padding: 2rem 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  width: 90%;
}

.action-cropper-buttons button,
.action-cropper-buttons .button {
  background-color: white;
  flex: 1;
  padding: 1rem;
  font-size: 1.7rem;
  border-radius: 6px;
  cursor: pointer;
}

:deep(.cr-slider) {
  padding-top: 0px;
  padding-bottom: 0px;
  background-color: white;
}

@media (max-width:600px) {
  .adjust-text {
    font-size: 1.3rem;
  }

  .action-cropper-buttons button {
    padding: .6rem;
    font-size: 1.3rem;
  }

  .button-box {
    gap: 1rem;
  }

  .crop-box {
    padding-top: 5rem;
  }

  .upImg {
    height: 7rem;
    width: 7rem;
  }
}
</style>