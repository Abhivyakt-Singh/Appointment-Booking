<template>
  <div class="main">
    <div>
      <div v-if="loading_" class="cal__loading__gl">
        <div class="loader-container">
          <v-progress-circular color="#002478" indeterminate />
        </div>
      </div>
      <Header fromPage="Setting" title="Role-Permission" toPage="/setting" toCenterPage="/settings"
        :isSubmitting="isSubmitting" :crossIcon="false" :headerBtnContain="false" :notificationUser="true" />
    </div>

    <div class="card-container">
      <v-card class="card-left" v-if="isMobile ? (currentView === 'role' ? true : false) : true">
        <MobileHeader title="Roles" toPage="/setting" blank_end=" " />
        <template v-slot:title>
          <div class="card-title-text none">Roles List</div>
        </template>
        <p class="px-4 pb-6 font-size-small role_text">
          A role provided access to predefined menus and features so that depending on assigned role an administrator
          can have
          access to what he need
        </p>
        <div class="left-card-container">
          <div class="client-list-container">
            <div class="clinet-by-alphabet-container">
              <v-list-item>
                <div class="list client-list-item" v-for="item in roles" :key="item.id" @click="  currentViewUpdate(),
                  setSelectRole(item.id)" :class="item?.id === activeValue && !isMobile && 'left-list-selected'">
                  <div class="d-flex justify-space-between align-center mb-1">
                    <div class="client-img d-flex align-center">
                      <div class="img-circle mr-3">
                        <p>{{ item.name.charAt(0) }}</p>
                      </div>
                      <div class="total-user">
                        <h3 class="client-name">
                          {{ item.name }}
                        </h3>
                        <div class="user">
                          Total {{ item.users.length }} users
                        </div>
                      </div>
                    </div>
                    <div class="edit" v-if="item.id != 1 && item.id != 2">
                      <NuxtLink :to="'/setting/role-permission/edit-role-permission/' + item.id">
                        <v-icon icon="mdi-pencil" size="18" class="mr-2" />
                        <span>Edit Role</span>
                      </NuxtLink>
                    </div>
                  </div>
                </div>
              </v-list-item>
            </div>
          </div>
          <NuxtLink to="/setting/role-permission/add-role-permission">
            <v-btn class="fab-icon" color="#002478" icon="mdi-plus" />
          </NuxtLink>
        </div>
      </v-card>
      <v-card class="card-right" :class="isMobile ? (currentView === 'role-details' ? 'active' : '') : true"
        v-if="selectedRole">
        <MobileHeader :stateBack="true" v-on:update-child="currentViewUpdate" blank_end=" " />
        <div class="card-main">
          <div class="text-center roll-icon">
            <div class="img-circle " style="text-align: center;">
              <p>{{ selectedRole?.name.charAt(0) }}</p>
            </div>
            <h1>{{ selectedRole.name }}</h1>
          </div>
          <v-tabs v-model="tab" class="tabs">
            <v-tab value="0">Role</v-tab>
            <v-tab value="1">User</v-tab>
          </v-tabs>

          <v-window v-model="tab" class="card-overflow">
            <v-window-item value="0">
              <div class="roll-name">
                <div class="flex-1">
                  <div>
                    <label>Role Name</label>
                    <h3 class="role-text">{{ selectedRole.name }}</h3>
                  </div>
                  <div>
                    <label>Description</label>
                    <h3>{{ selectedRole.description }}</h3>
                  </div>
                  <div>
                    <NuxtLink :to="'/setting/role-permission/edit-role-permission/' + selectedRole.id"
                      v-if="selectedRole.id != 1 && selectedRole.id != 2">
                      <v-btn class="client-edit product-edit-btn" v-if="isPermissionGrantHandler('edit_product')">
                        <v-icon icon="mdi-pencil" size="22" color="#002478" />
                      </v-btn>
                    </NuxtLink>
                  </div>
                </div>
              </div>
              <div class="tab-content">
                <h2 class="permission-text">Permissions</h2>
                <div v-for="permission in module" :key="permission.id">
                  <v-checkbox :label="permission.name" density="comfortable" class="bold-text" :disabled="true"
                    :model-value="checkSelectAll(permission.id)" />
                  <div class="selction">
                    <div>
                      <v-checkbox :label="sub.name"
                        v-for="sub in permission.sub.slice(0, (permission.sub.length + 1) / 2)" :key="sub.id"
                        :disabled="true" :model-value="checkPermissionIncluded(sub.id)" />
                    </div>
                    <div>
                      <v-checkbox :label="sub.name" v-for="sub in permission.sub.slice(
                        (permission.sub.length + 1) / 2,
                        permission.sub.length + 1
                      )" :disabled="true" :model-value="checkPermissionIncluded(sub.id)" :key="sub.id" />
                    </div>
                  </div>
                </div>
              </div>
            </v-window-item>

            <v-window-item value="1">
              <v-list-item class="client-list-item m-p-0 h-E" v-ripple v-for="user in selectedRole.users"
                :key="user.id">
                <div class="list">
                  <div class="d-flex justify-space-between align-center mb-1">
                    <div class="client-img roll-img d-flex align-center">
                      <div class="dyn-avatar without-img" v-if="!user.image">
                        {{ user?.name?.at() }}
                      </div>
                      <img v-if="user?.image" class="dyn-avatar with-img" :src="user?.image" />
                      <!-- </div> -->
                      <div class="ml-2">
                        <h3 class="client-name capitalize-first">
                          {{ user.name }}
                        </h3>
                        <small class="email_text">{{ user.email }}</small>
                      </div>
                    </div>
                    <div class="profile">
                      {{ selectedRole.name }}
                    </div>
                  </div>
                </div>
              </v-list-item>
              <div class="empty-data">
                <v-list-item v-if="selectedRole?.users?.length === 0">
                  <h3 class="client-name text-center">
                    No User Found
                  </h3>
                </v-list-item>
              </div>
            </v-window-item>
          </v-window>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import { isMobileFun } from "@/utils/isMobile";
import Header from "@/components/reusable/header.vue";

useHead({ title: "Settings/Role-Permission" });

const isMobile = isMobileFun();
const { getRoleList } = useRole();
const { getPermissionList } = usePermission();
const loading_ = ref(false);
const roles = ref([]);
const tab = ref(0);
const currentView = ref('role');
const selectedRole = ref(null);
const selectedPermission = ref([]);
const activeValue = ref(1);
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

const currentViewUpdate = () => {

  if (currentView.value == "role-details") {
    currentView.value = "role";
  } else {
    currentView.value = "role-details";
  }
}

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

const setSelectRole = (id) => {
  activeValue.value = id
  selectedRole.value = roles.value.filter((e) => e.id == id)[0];
  selectedPermission.value = [];
  selectedRole.value.permissions.forEach((e) => {
    if (e.parent_id != null && e.parent_id != "") {
      selectedPermission.value.push(e.id);
    }
  });
};

const getRoles = async () => {
  loading_.value = true;
  const { data } = await getRoleList();
  loading_.value = false;
  roles.value = data;
  setSelectRole(roles.value[0].id);
};

const getPermission = async () => {
  module.value = [];
  const { data } = await getPermissionList();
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

onBeforeMount(async () => {
  getRoles();
  getPermission();
});
</script>

<style scoped src="../../client/client.css" />
<style scoped src="./role-permission.css" />
<style scoped src="../location/location.css" />
<style scoped>
.roll-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.dyn-avatar {
  border: .1rem solid #002478;
  width: 4rem;
  height: 4rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  padding: .3rem;
  text-transform: uppercase;
  color: #002478;
  font-size: 2rem;
  font-weight: 700;
}

.card-overflow {
  height: 65vh;
}

.client-list-item {
  padding: 0.8rem 1.2rem;
  cursor: pointer;
}

.m-p-0 {
  padding: 0 !important;
}

.h-E:hover {
  background-color: transparent !important;
}

.empty-data {
  margin-top: 5rem;
}

@media (max-width: 950px) {
  .role_text {
    text-align: center;
    margin: 0 0.5rem;
  }

  .client-list-container {
    height: calc(100vh - 8rem) !important;
    padding-bottom: 8rem;
  }

  .left-card-container {
    height: calc(100vh - 10rem);
  }

  .card-container {
    height: 100vh !important;
  }

  .card-left {
    border-radius: 0 !important;
  }

  .tab-content {
    height: calc(100vh - 20rem) !important;
    padding-bottom: 6rem !important;
  }

  .card-overflow {
    height: calc(100vh - 16rem) !important;
  }
}
</style>