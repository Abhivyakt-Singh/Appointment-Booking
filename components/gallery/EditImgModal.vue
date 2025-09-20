<template>
  <div v-if="currentView == 'editImg'" class="side-bar-container staff-sidebar appointment-sidebar edit-upload-card">
    <v-card style="height: 100vh">
      <div class="sidebar-header">
        <v-icon @click="handleCurrentViewClick('calendar')" icon="mdi-close" size="24" color="#566A7F" />
        <p class="card-title-text">Upload Images</p>
        <p />
      </div>
      <div class="sidebar-card-content">
        <div class="sidebar-card-main">
          <div class="upload" @click="$refs.fileInput.click()">
            <div class="upload_icon">
              <img v-if="!previewImage" src="~/assets/images/upload-icon.png" alt="" width="64" />
              <img v-if="previewImage" :src="previewImage" alt="" width="64" />
            </div>
            <h1 class="logo">Upload Gallery Image</h1>
            <p>
              Drop files here or click
              <span class="text-decoration-underline cursor" @click="$refs.fileInput.click()">browse</span> through your
              machine
            </p>
            <input style="display: none" ref="fileInput" type="file" name="file-upload" accept="image/*"
              @change="onUploadFilesHandler" />
          </div>
          <div class="input-box">
            <v-text-field class="details-input" density="comfortable" color="#002478" label="Add Title to image"
              variant="outlined" v-model="name" />
          </div>
        </div>
      </div>
    </v-card>
    <div v-if="showCroppie" class="crop-box">
      <div class="action-cropper-buttons">
        <div class="adjust-text">Adjust Photos</div>
        <div class="button-box">
          <button @click="cancelCroppie">
            <v-icon icon="mdi-delete-outline" size="22" color="#ef0909" />
          </button>
          <div class="button" @click.stop="cropImage">Continue</div>
        </div>
      </div>
      <div class="crop-showcase">
        <div id="croppie" />
      </div>
    </div>
    <div class="select-service-btn-container select-service-btn_contain"
      style="flex-direction: row !important; align-items: center !important;">
      <div style="background-color: #f44336 !important;" class="select-service-btn btn-containined  select-service-btn_"
        @click="deleteImg()" v-if="isPermissionGrantHandler('delete_gallery')">
        <p>Delete</p>
      </div>
      <div color="#002478" class="select-service-btn btn-containined select-service-btn_" @click="onSubmitHandler()">
        <p>Save</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useToasterStore } from "@/store/toaster";
import Croppie from 'croppie';
import 'croppie/croppie.css';

const emit = defineEmits(["current-view-update"]);

const props = defineProps({
  currentView: { type: String, required: false },
  item: { type: Object }
});

const toasterStore = useToasterStore();
const { updateGallery, deleteGalleryById } = useGallery();

const showCroppie = ref(false);
const croppieInstance = ref(null);
const previewImage = ref("");
const name = ref("");
const image = ref("");

const handleCurrentViewClick = (params) => {
  previewImage.value = "";
  name.value = "";
  image.value = "";
  emit("current-view-update", params);
};

const onUploadFilesHandler = (event) => {
  const target = event.target;
  const files = target.files;
  if (!files || !files[0]) return;

  const file = files[0];

  if (file.size > 1 * 1024 * 1024) {
    toasterStore.error({ text: `Large Image ${file.name}: Please upload images smaller than 1 MB.` });
    return;
  }
  const url = URL.createObjectURL(file);

  previewImage.value = url;
  image.value = file;
  showCroppieFunc(url);
};

const initCroppie = (url) => {
  nextTick(() => {
    croppieInstance.value = new Croppie(document.getElementById('croppie'), {
      url: url,
      viewport: { width: 350, height: 350 },
      boundary: { width: '100%', height: '100%' },
    });
  }).catch(error => {
    console.error("Error initializing Croppie:", error);
    toasterStore.error({ text: "Error initializing Croppie." });
  });
};

const cropImage = () => {
  croppieInstance.value.result({
    type: 'blob',
    format: 'png',
    quality: 1,
  }).then((croppedBlob) => {
    const url = URL.createObjectURL(croppedBlob);
    const file = new File([croppedBlob], `cropped_image.png`, { type: 'image/png' });

    previewImage.value = url;
    image.value = file;

    showCroppie.value = false;
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  }).catch(error => {
    console.error("Error cropping image:", error);
    toasterStore.error({ text: "Error cropping image." });
  });
};

const showCroppieFunc = (url) => {
  showCroppie.value = true;
  initCroppie(url);
};

const cancelCroppie = () => {
  previewImage.value = "";
  image.value = "";
  showCroppie.value = false;
  if (croppieInstance.value) {
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  }
};

const onSubmitHandler = async () => {
  if (!name && !image) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    return;
  }

  const formData = new FormData();
  formData.append('gallery_id', props.item.id);
  formData.append('name', name.value);
  if (image.value != previewImage.value) {
    formData.append('image', image.value);
  }
  const { status } = await updateGallery(formData);
  if (status) {
    toasterStore.success({ text: "Image Upload Successfully" });
    handleCurrentViewClick('uploadImg');
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
};

const deleteImg = async () => {
  const { status } = await deleteGalleryById({ gallery_id: props.item.id });
  if (status) {
    toasterStore.success({ text: "Image Delete Successfully" });
    handleCurrentViewClick('uploadImg');
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
}

watch(() => props.item, (newVal, oldVal) => {
  if (newVal) {
    name.value = props.item.name;
    previewImage.value = props.item.image;
  }
})
</script>

<style scoped src="../../pages/new-appointment.css" />
<style scoped src="../../pages/client/client.css" />
<style scoped src="../../pages/appointment/appointment.css" />
<style scoped src="../../pages/setting/business-detail/business-detail.css" />
<style scoped>
.edit-upload-card {
  position: fixed !important;
}

.upload {
  padding-top: 4rem;
}

.upload_icon {
  margin-bottom: 0 !important;
  padding: 2rem 4rem !important;
}

.v-btn {
  letter-spacing: 0 !important;
}

.logo {
  margin-top: 1rem;
}

.cursor {
  cursor: pointer;
}

.input-box {
  padding-top: 7rem;
  border-radius: 0.3125rem !important;
}

.select-service-btn_contain {
  column-gap: 1rem;
}

.select-service-btn_ {
  background: var(--primary-color) !important;
  text-align: center;
  padding: 0.8rem !important;
  border-radius: 0.5rem;
  cursor: pointer;
}

.select-service-btn_ p {
  font-size: var(--font-size-small) !important;
  font-weight: var(--font-weight-bold) !important;
}

.red-border {
  background: transparent !important;
  border: 1px solid var(--red-font) !important;
}

.red-border p {
  color: var(--red-font) !important;
}

.select-service-btn-container .btn-border {
  margin-bottom: 0 !important;
}

@media (max-width: 950px) {
  .select-service-btn_contain {
    bottom: 0 !important;
  }
}
</style>
<style scoped>
.crop-box {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 120;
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
</style>