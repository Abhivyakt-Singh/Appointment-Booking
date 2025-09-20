<template>
  <div class="side-bar-container" v-if="staffStore.isOpen">
    <v-card style="height: 100%">
      <div class="sidebar-header">
        <p />
        <p class="card-title-text">Assign Staff</p>
        <v-icon icon="mdi-close" size="24" color="#566A7F" @click="staffStore.close"></v-icon>
      </div>
      <div class="sidebar-search-container">
        <input placeholder="Search staff by name.." type="search" v-model="searchTerm" />
        <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
      </div>
      <div class="select-all-container">
        <div class="select-container" @click="selectAllClients">
          <div class="radio-container" :class="{ 'active-staff-radio': selectedStaffs.length === staffs.length }">
            <v-icon icon="mdi-check" size="18" color="#fff"></v-icon>
          </div>
          <h4 class="select-text">Select All</h4>
        </div>
      </div>
      <div class="sidebar-card-main">
        <h2 v-if="props.filteredStaffs && !props.filteredStaffs.length">
          Please Select Location First!
        </h2>
        <template v-else>
          <div v-if="loading">
            <div v-for="item in
              Array.from({ length: 15 }, (_, index) => ({ id: index }))
            " class="skeleton  skeleton-text skeleton-text__body"></div>
          </div>
          <div :class="isStaffSelected(staff) && 'active-staff-list'" @click="handleStaffSelection(staff)" v-else
            v-ripple class="assign-services-list" :key="staff?.id" v-for="staff in staffs">
            <div class="staff-flex-row">
              <div class="staff-border">
                <img v-if="staff?.image" :src="staff?.image" alt="staff-img" />
                <h1 class="capitalize-first initials-back" v-else>{{ staff.name[0] + " " }}</h1>
              </div>
              <h5 class="sidebar-staff-name- capitalize-first">
                {{ staff?.name }}
              </h5>
            </div>
            <div class="radio-container" :class="isStaffSelected(staff) && 'active-staff-radio'">
              <v-icon icon="mdi-check" size="18" color="#fff"></v-icon>
            </div>
          </div>
        </template>
      </div>
      <div class="select-service-btn-container">
        <v-btn color="#002478" class="select-service-btn" @click="selectedStaffHandler">
          <p>Select ({{ selectedStaffs.length }})</p>
        </v-btn>
      </div>
    </v-card>
  </div>
</template>

<script setup>
import { useStaffStore } from "@/store/staff";
const staffStore = useStaffStore();
const { getStaff } = useStaff();
const staffs = ref([]);
const allStaffs = ref([]);
const selectedStaffs = ref([]);
const isChecked = ref([]);
const loading = ref(false);
const searchTerm = ref("");

const emit = defineEmits(["getSelectedStaffEmit", "emitAllStaffs"]);
const props = defineProps({
  filteredStaffs: { type: Array },
  existedStaffs: { type: Array },
  locations: { type: Array }
});

const selectedStaffHandler = () => {
  staffStore.data = selectedStaffs.value;
  isChecked.value = selectedStaffs.value?.map(
    (item) => item.id
  );
  emit("getSelectedStaffEmit", selectedStaffs.value, isChecked.value);
  staffStore.close();
};

const isStaffSelected = (args) => {
  return selectedStaffs.value.some(
    (selectedStaff) => selectedStaff.id === args.id
  );
};

const handleStaffSelection = (args) => {
  const index = selectedStaffs?.value?.findIndex(
    (staff) => staff.id === args?.id
  );
  if (index === -1) {
    selectedStaffs.value.push(args);
  } else {
    selectedStaffs.value.splice(index, 1);
  }
};


watch(() => props.existedStaffs, (newVal, oldVal) => {
  if (newVal) {
    selectedStaffs.value = newVal
  }
});
const selectAllClients = () => {
  if (selectedStaffs.value.length === staffs.value.length) {
    selectedStaffs.value = [];
  } else {
    selectedStaffs.value = [...staffs.value];
  }
};


onBeforeMount(async () => {
  loading.value = true
  const { data } = await getStaff();
  staffs.value = props?.locations ? data?.filter((item) => props?.locations?.includes(item?.location_id)) : data;
  allStaffs.value = staffs.value
  emit("emitAllStaffs", allStaffs.value);
  loading.value = false
  if (props.existedStaffs?.length && staffs.value.length) {
    selectedStaffs.value = staffs.value.filter((staff) =>
      props.existedStaffs?.some(
        (item) => (item.staff_id || item.id) === staff.id
      )
    );
    isChecked.value = selectedStaffs.value?.map((item) => item.id);
  }
});

watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length > 0) {

      let keyword = searchTerm.value.trim().toLowerCase();
      const filteredStaff = allStaffs.value.filter(({ name }) =>
        name.toLowerCase().startsWith(keyword)
      );
      if (filteredStaff.length) {
        staffs.value = filteredStaff
      } else {
        staffs.value = [];
      }
    } else {
      staffs.value = allStaffs.value
    }
  },
);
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
  padding: 0.5rem 1rem;
  display: flex;
  align-items: center;
  box-shadow: 0px 1px 4px 0px #00000040;
  justify-content: space-between;
  margin-bottom: 1rem;
  cursor: pointer;
}

.assign-services-list:hover {
  background-color: #eef3ff;
}

.active-staff-list {
  background-color: #eef3ff;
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

.select-all-container {
  padding-top: 1rem;
  border-bottom: 0.1rem solid #566a7fcc;
}

.select-container {
  display: flex;
  align-items: center;
  column-gap: .5rem;
  padding: 1rem 2rem !important;
  cursor: pointer;
}

.radio-container {
  border: .1rem solid #002478;
  border-radius: 3rem;
  width: 1.8rem;
  height: 1.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.active-staff-radio {
  background-color: #002478;
}

.select-text {
  font-size: 1.4rem;
  color: #444053 !important
}

.initials-back {
  background-color: var(--primary-color);
  color: white;
  height: 100%;
  width: 100%;
  display: grid;
  place-items: center;
  border-radius: 50%;
  font-weight: 400;
}
</style>
