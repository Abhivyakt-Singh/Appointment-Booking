<template>
  <div class="side-bar-container">
    <v-card style="height: 100%">
      <div class="sidebar-header">
        <p />
        <p class="card-title-text">Selected Resource</p>
        <v-icon
          icon="mdi-close"
          size="24"
          color="#566A7F"
          @click="closeModal"
        ></v-icon>
      </div>
      <div class="sidebar-search-container">
        <input placeholder="Search resource by name.." type="search" />
        <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
      </div>
      <div class="sidebar-card-main">
        <div
          :class="isResourceSelected(resource.id) && 'active-staff-list'"
          class="assign-services-list"
          :key="resource?.id"
          v-for="resource in props.allResources"
          @click="handleStaffSelection(resource)"
        >
          <div class="staff-flex-row">
            <h5 class="sidebar-staff-name- capitalize-first">
              {{ resource?.name }}
            </h5>
          </div>
          <div
            class="radio-container"
            :class="isResourceSelected(resource.id) && 'active-staff-radio'"
          >
            <v-icon icon="mdi-check" size="18" color="#fff"></v-icon>
          </div>
        </div>
      </div>
      <div class="select-service-btn-container">
        <v-btn
          color="#002478"
          class="select-service-btn"
          @click="selectResource"
        >
          <p>Select ({{ selectedResource.length }})</p>
        </v-btn>
      </div>
    </v-card>
  </div>
</template>

<script setup>
const emit = defineEmits(["getSelectedResourceEmit", "disableModal"]);
const props = defineProps({
  allResources: { type: Array },
  existResource: { type: Array },
});

const selectedResource = ref([]);

const isResourceSelected = (id) => {
  return selectedResource.value.some((resource) => resource.id === id);
};

const handleStaffSelection = (args) => {
  const index = selectedResource?.value?.findIndex(
    (resource) => resource.id === args?.id
  );
  if (index === -1) {
    selectedResource.value.push(args);
  } else {
    selectedResource.value.splice(index, 1);
  }
};

const closeModal = () => {
  emit("disableModal", true);
};

const selectResource = () => {
  emit("getSelectedResourceEmit", selectedResource.value);
};

onBeforeMount(async () => {
  if (
    props.allResources &&
    props.existResource &&
    props.allResources.length &&
    props.existResource.length
  ) {
    props.existResource.forEach((e) => {
      handleStaffSelection(e);
    });
  }
});
</script>

<style scoped src="../../pages/client/add-client/add-client.css" />
<style scoped src="../../pages/staff/add-staff/add-staff.css" />
<style scoped src="../../pages/setting/business-detail/business-detail.css" />
<style scoped src="../../pages/services/add-services/add-services.css" />

<style scoped>
.sidebar-card-main {
  padding: 1rem;
  padding-bottom: 5rem;
}

.sidebar-search-container {
  margin: 0 2rem;
}

.assign-services-list {
  background-color: #fff;
  border-radius: 0.5rem;
  padding: 1.5rem 1rem;
  display: flex;
  align-items: center;
  box-shadow: 0px 1px 4px 0px #00000040;
  justify-content: space-between;
  margin-bottom: 1rem;
  cursor: pointer;
}
.assign-services-list:hover{
  background-color: #eef3ff;
}
.active-staff-list {
  background-color: #eef3ff !important;
}

.active-staff-radio {
  background-color: #002478 !important;
}

.staff-border {
  border: 0.1rem solid #002478;
  border-radius: 100rem;
  width: 4rem;
  height: 4rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.staff-border img {
  width: 3.2rem;
  height: 3.2rem;
  border-radius: 100rem;
}

.sidebar-staff-name- {
  color: #566a7f;
  font-size: 1.2rem;
}

.staff-flex-row {
  display: flex;
  align-items: center;
  column-gap: 1.4rem;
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
</style>