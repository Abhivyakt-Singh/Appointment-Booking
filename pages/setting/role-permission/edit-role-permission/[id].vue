<template>
  <div class="main">
    <v-form class="main" @submit.prevent="onSubmitHandler">
      <Header fromPage="Setting" title="Role & Permission" subtitle="Edit New Role / Permission" btnContained="Save"
        btnContainedType="submit" toPage="/setting" centerPage="/setting/role-permission" :crossIcon="true"
        :headerBtnContain="true" />
      <MobileHeader title="Edit Role & Permission" fromPage="/setting/role-permission" blank=" " />
      <div class="card-container-" v-if="editRole">
        <div class="card-main">
          <div class="content-container">
            <div class="info-left">
              <h5>Basic Details of Role</h5>
              <p>Add your full role name and add some short description about role.</p>
            </div>
            <v-card class="input-card">
              <div class="mtInput">
                <v-text-field class="details-input mb-4" density="comfortable" color="#8E8C8CF0" model-value=""
                  label="Full Name" variant="outlined" v-model="editRole.name"
                  :rules="[(v) => !!v || 'Name is required']" />
                <v-textarea density="comfortable" class="details-input" color="#8E8C8CF0" model-value=""
                  label="Description" placeholder="Write description here..." variant="outlined"
                  v-model="editRole.description" />
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Permissions</h5>
              <p>Setup which sections are accessible to each user permission level. All logged in staff can access the
                calendar, and owner accounts have full system access.</p>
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
              <v-btn class="btn-containined" type="submit">Update</v-btn>
            </div>
          </div>
        </div>
      </div>
      <StickyBottom leftText="Delete" rightText="Save" />
    </v-form>
  </div>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";

useHead({ title: "Settings/Role-Permission/Edit Role Permission" });
definePageMeta({ layout: false });

const { $toast, $router } = useNuxtApp();
const route = useRoute();
const { getRoleById, updateRole } = useRole();
const { getPermissionList } = usePermission();

const selectedRole = ref(null);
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
const editRole = ref({
  name: "",
  description: "",
  permission: [],
});

/* Permission Check */
const selectParent = (event, id) => {
  const subPermissions = module.value.find((e) => e.id == id).sub;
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
  const subPermissions = module.value.find((e) => e.id == id).sub;
  const selectedSubPermissions = subPermissions.filter((sub) => checkPermissionIncluded(sub.id));
  if (selectedSubPermissions.length == 0) {
    const index = selectedPermission.value.indexOf(id);
    if (index > -1) {
      selectedPermission.value.splice(index, 1);
    }
  } else if (!checkPermissionIncluded(id)) {
    selectedPermission.value.push(id);
  }
};

const checkPermissionIncluded = (id) => {
  return selectedPermission.value.includes(id);
};

const checkSelectAll = (id) => {
  const subPermissions = module.value.find((e) => e.id == id).sub;
  return subPermissions.every((sub) => checkPermissionIncluded(sub.id));
};

const getPermission = async () => {
  module.value = [];
  const { data } = await getPermissionList();
  data.forEach((item) => {
    if (item.parent_id != null) {
      const sub = {
        id: item.id,
        name: item.name,
      };
      const parentModule = module.value.find((e) => e.id == item.parent_id);
      if (parentModule) {
        parentModule.sub.push(sub);
      }
    } else {
      module.value.push({
        id: item.id,
        name: item.name,
        sub: [],
      });
    }
  });
  getRole();
};

const getRole = async () => {
  const { data } = await getRoleById(route.params.id);
  selectedRole.value = data;
  selectedPermission.value = [];
  selectedRole.value.permissions.forEach((e) => {
    if (e.parent_id != null) {
      selectedPermission.value.push(e.id);
      addParentPermission(e.parent_id);
    }
  });
  editRole.value.name = selectedRole.value.name;
  editRole.value.description = selectedRole.value.description;
};

const onSubmitHandler = async () => {
  if (!editRole.value.name) {
    $toast.info("Please fill in all the required fields");
    return;
  }
  editRole.value.permission = selectedPermission.value;
  editRole.value.role_id = selectedRole.value.id;
  const { status, errors, message } = await updateRole(editRole.value);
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
<style scoped src="../add-role-permission/add-role-permission.css" />