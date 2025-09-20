<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <Header fromPage="Service" title="Add Category" btnContained="Save" toPage="/services" btnContainedType="sumbit"
      :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" />
    <MobileHeader title="Add New Category" fromPage="/services" blank=" " />
    <div class="card-container">
      <div class="card-main">
        <div class="content-container" style="position: relative;z-index: 10;">
          <div class="info-left none">
            <h5>Add Category</h5>
            <p class="add-cate">
              Add a category name and add a short description.
            </p>
          </div>
          <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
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
                      <v-icon icon="mdi-delete-outline" size="22" color="#ef0909"></v-icon>
                    </div>
                    <div class="button" @click.stop="cropImage">Continue</div>
                  </div>
                </div>
                <div class="crop-showcase">
                  <div id="croppie"></div>
                </div>
              </div>
              <v-avatar class="activeprofile-img" v-if="previewImage">
                <img :src="previewImage" alt="" class="avatar-img" />
                <div class="activedelete-btn" @click="previewImage = ''" v-html="IDelete" />
              </v-avatar>
            </div>
            <div class="input-container mtInput">
              <v-text-field density="comfortable" class="details-input" color="#002478"
                v-model="serviceCategoryInfo.name" label="Category Name *" variant="outlined"
                :rules="[(v) => !!v || 'Category Name is required!']"></v-text-field>
              <v-text-field density="comfortable" class="details-input visible-hidden" color="#002478" model-value=""
                label="Category Name" variant="outlined"></v-text-field>
            </div>
            <div class="input-container mtInput mb-4">
              <v-textarea density="comfortable" class="details-input" color="#002478"
                v-model="serviceCategoryInfo.description" label="Description"
                placeholder="Write service description here..." variant="outlined"></v-textarea>
            </div>
          </v-card>
        </div>
        <div class="content-container">
          <div class="info-left">
            <h5>Service Color</h5>
            <p class="add-cate">
              Choose the colour that this category will use for the service and
              on calendar.
            </p>
          </div>
          <v-card class="input-card input__card" style="box-shadow: var(--shadow) !important;">
            <div class="selected-services-container title">
              <h5>Select Colour</h5>
            </div>
            <div class="select-color-container">
              <div class="color_select d-flex">
                <label v-for="(color, index) in colorCodes" :key="index" :class="[
                  'color_lable',
                  'fcolor' + (index + 1),
                  'color' + (index + 1),
                ]" :style="`background-color:${color}`">
                  <input type="radio" :name="'radio_' + index" :value="color" v-model="serviceCategoryInfo.color" />
                  <span class="checkmark"></span>
                </label>
              </div>
            </div>
          </v-card>
        </div>
      </div>
    </div>
    <div class="Save">
      <v-btn class="btn-containined hide-desktop">Save </v-btn>
    </div>
  </v-form>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import { IDelete } from "~/assets/svg/svgs";
import { useToasterStore } from "@/store/toaster";
import Croppie from 'croppie';
import 'croppie/croppie.css';

useHead({ title: "Service/Add Category" });

const toasterStore = useToasterStore();
const router = useRouter();
const { createServiceCategory } = useServiceCategory();

const showCroppie = ref(false);
const croppieInstance = ref(null);
const currentFileIndex = ref(null);
const previewImage = ref("");
const isSubmitting = ref(false);
const serviceCategoryInfo = ref({
  name: "",
  status: "1",
  description: "",
  color: "",
  image: ""
});
const colorCodes = [
  '#FBD4D4',
  '#E5FFC9',
  '#FFFBD7',
  '#FED5ED',
  '#DDFFD6',
  '#FFEAD1',
  '#D1FBFF',
  '#E4DFFF',
  '#DAE1F0',
  '#D2E3FF',
  '#FFD4F1',
  '#F3D9FF'
];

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
  serviceCategoryInfo.value.image = file;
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
    serviceCategoryInfo.value.image = file
    showCroppie.value = false;
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  });
};

const cancelCroppie = () => {
  if (currentFileIndex.value !== null) {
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
  if (!serviceCategoryInfo.value.name) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  const formData = new FormData();
  Object.keys(serviceCategoryInfo.value).forEach((key) => {
    formData.append(key, serviceCategoryInfo.value[key]);
  });

  const { status, errors } = await createServiceCategory(formData);
  if (status) {
    toasterStore.success({ text: "Service Category Created Successfully" });
    router.back();
  } else {
    toasterStore.error({ text: errors });
  }
  isSubmitting.value = !isSubmitting.value;
};

onMounted(() => {
  serviceCategoryInfo.value.color = colorCodes[0];
});
</script>

<style scoped src="../../client/add-client/add-client.css" />
<style scoped src="../../staff/add-staff/add-staff.css" />
<style scoped src="../services.css" />
<style scoped>
.add-cate {
  color: #566a7f;
  width: 19.063rem;
}

@media (max-width: 950px) {
  .info-left p {
    width: 100%;
  }

  .card-container {
    height: calc(100vh - 9rem);
  }

  .Save {
    bottom: 0rem !important;
    padding: 0 1rem 0.5rem 1rem !important;
  }
}
</style>
<style scoped>
.profile-img {
  height: 106px !important;
  width: 135px !important;
  border-radius: 10px !important;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.activedelete-btn {
  right: -3rem;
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