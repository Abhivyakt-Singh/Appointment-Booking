<template>
  <div class="main">
    <div v-if="loading_" class="cal__loading__gl">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <v-form class="main" @submit.prevent="onSubmitHandler">
      <Header fromPage="Setting" title="Role & Permission" subtitle="Add New Role / Permission" btnContained="Save"
        btnContainedType="submit" centerPage="/setting/role-permission" toPage="/setting" :crossIcon="true"
        :headerBtnContain="true" />
      <MobileHeader title="Add Role & Permission" fromPage="/setting/role-permission" blank=" " />
      <div class="card-container-">
        <div class="card-main">
          <div class="content-container">
            <div class="info-left">
              <h5>Basic Details of Role</h5>
              <p class="sub__text">
                Add your full role name and add some short description about role.
              </p>
            </div>
            <v-card class="input-card">
              <div class="mtInput">
                <v-text-field class="details-input mb-4" density="comfortable" color="#8E8C8CF0" model-value=""
                  label="Full Name" variant="outlined" v-model="newRole.name"
                  :rules="[(v) => !!v || 'Name is required']" />
                <v-textarea density="comfortable" class="details-input" color="#8E8C8CF0" model-value=""
                  label="Description" placeholder="Write description here..." variant="outlined"
                  v-model="newRole.description" />
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Permissions</h5>
              <p class="sub__text">
                Setup which sections are accessible to each user permission level. All logged in staff can access the
                calendar, and owner accounts have full system access.
              </p>
            </div>
            <v-card class="input-card">
              <div v-for="permission in module" :key="permission.id" class="check-box-contain">
                <v-checkbox :label="permission.name" density="comfortable" class="bold-text custom-checkbox"
                  @change="selectParent($event, permission.id)" :model-value="checkSelectAll(permission.id)" />
                <div class="selction">
                  <div>
                    <v-checkbox :label="sub.name"
                      v-for="sub in permission.sub.slice(0, (permission.sub.length + 1) / 2)" :key="sub.id"
                      @change="selectChild($event, sub.id, permission.id)"
                      :model-value="checkPermissionIncluded(sub.id)" class="custom-subcheck" />
                  </div>
                  <div>
                    <v-checkbox :label="sub.name"
                      v-for="sub in permission.sub.slice((permission.sub.length + 1) / 2, permission.sub.length + 1)"
                      @change="selectChild($event, sub.id, permission.id)"
                      :model-value="checkPermissionIncluded(sub.id)" :key="sub.id" class="custom-subcheck" />
                  </div>
                </div>
              </div>
            </v-card>
            <div class="Save hide-desktop">
              <v-btn class="btn-containined" type="submit">Save</v-btn>
            </div>
          </div>
        </div>
      </div>
      <StickyBottom leftText="" rightText="Save" />
    </v-form>
  </div>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";

useHead({ title: "Settings/Role-Permission/Add Role Permission" });
definePageMeta({ layout: false });

const { $toast, $router } = useNuxtApp();
const { getPermissionList } = usePermission();
const { createRole } = useRole();

const loading_ = ref(false);
const selectedPermission = ref([]);
const module = ref([
  {
    id: 0,
    name: "",
    sub: [
      {
        id: 0,
        name: "",
      },
    ],
  },
]);
const newRole = ref({
  name: "",
  description: "",
  permission: [],
});

/* Permission Check */
const selectParent = (event, id) => {
  const subPermissions = module.value.find((e) => e.id === id).sub;
  if (event.target.checked) {
    subPermissions.forEach((sub) => {
      if (!checkPermissionIncluded(sub.id)) {
        selectedPermission.value.push(sub.id);
      }
    });
    if (!checkPermissionIncluded(id)) {
      selectedPermission.value.push(id);
    }
  } else {
    subPermissions.forEach((sub) => {
      const subIndex = selectedPermission.value.indexOf(sub.id);
      if (subIndex > -1) {
        selectedPermission.value.splice(subIndex, 1);
      }
    });
    const parentIndex = selectedPermission.value.indexOf(id);
    if (parentIndex > -1) {
      selectedPermission.value.splice(parentIndex, 1);
    }
  }
};

const selectChild = (event, id, parentId) => {
  if (event.target.checked) {
    if (!checkPermissionIncluded(id)) {
      selectedPermission.value.push(id);
    }
  } else {
    const subIndex = selectedPermission.value.indexOf(id);
    if (subIndex > -1) {
      selectedPermission.value.splice(subIndex, 1);
    }
  }
  addParentPermission(parentId);
};

const addParentPermission = (id) => {
  let count = 0;
  let sub = module.value.filter((e) => e.id == id)[0].sub;
  sub.forEach((e) => {
    if (checkPermissionIncluded(e.id)) {
      count = count + 1;
    }
  });
  if (count == 0) {
    let index = selectedPermission.value.indexOf(id);
    if (index > -1) {
      selectedPermission.value.splice(index, 1);
    }
  } else if (!checkPermissionIncluded(id)) {
    selectedPermission.value.push(id);
  }
};

const checkPermissionIncluded = (id) => {
  let output = false;
  selectedPermission.value.forEach((e) => {
    if (e == id) {
      output = true;
    }
  });
  return output;
};

const checkSelectAll = (id) => {
  let count = 0;
  let sub = module.value.filter((e) => e.id == id)[0].sub;
  sub.forEach((e) => {
    if (checkPermissionIncluded(e.id)) {
      count = count + 1;
    }
  });
  if (count == sub.length) {
    return true;
  } else {
    return false;
  }
};

const getPermission = async () => {
  loading_.value = true;
  module.value = [];
  const { data } = await getPermissionList();
  loading_.value = false;
  for (const key in data) {
    if (data[key].parent_id != null) {
      let sub = {
        id: data[key].id,
        name: data[key].name,
      };
      if (module.value.filter((e) => e.id == data[key].parent_id).length > 0) {
        module.value
          .filter((e) => e.id == data[key].parent_id)[0]
          .sub.push(sub);
      }
    } else {
      module.value.push({
        id: data[key].id,
        name: data[key].name,
        sub: [],
      });
    }
  }
};

const onSubmitHandler = async () => {
  if (!newRole.value.name) {
    $toast.info("Please fill in all the required fields");
    return;
  }
  newRole.value.permission = selectedPermission.value;
  const { status, errors, message } = await createRole(newRole.value);
  if (status) {
    $toast.success(message);
    $router.back();
  } else {
    $toast.error(errors);
  }
};

onBeforeMount(async () => {
  getPermission();
});
</script>

<style scoped>
:deep(.v-label) {
  opacity: 1 !important;
  font-size: var(--font-size-small);
}

.card-container- {
  display: flex;
  column-gap: 1rem;
  height: 90vh;
  overflow-y: scroll;
}

.check-box-contain {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.selction {
  width: 100% !important;
}

.card-container- {
  display: flex;
  column-gap: 1rem;
  height: 90vh;
  overflow-y: scroll;
}

:deep(.custom-checkbox .v-icon) {
  font-size: 28px;
}

:deep(.custom-subcheck .v-icon) {
  font-size: 25px;
  border-radius: 40px !important;
}

:deep(.custom-checkbox .v-label) {
  font-size: 17px;
}

:deep(.custom-subcheck .v-label) {
  font-size: 13px;
}

@media (max-width: 950px) {
  .card-container- {
    height: calc(100vh - 10rem) !important;
  }
}
</style>
<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../role-permission.css" />
<style scoped src="./add-role-permission.css" />