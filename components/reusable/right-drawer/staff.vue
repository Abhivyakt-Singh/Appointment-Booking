<template>
  <div class="side-bar-container staff-sidebar" v-if="showStaff">
    <v-card>
      <div class="sidebar-header">
        <v-icon icon="mdi-keyboard-backspace" size="24" color="#566A7F" @click="showStaff = false" />
        <p class="card-title-text">Select Staff</p>
        <p />
      </div>
      <div class="sidebar-card-content">
        <div class="sidebar-search-container mb-4">
          <input placeholder="Search Staff by name..." type="search">
          <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
        </div>
        <div class="sidebar-card-main">
          <div class="client_list justify-space-between" v-for="item in client" :key="item.id"
            @click="selectedStaffunc">
            <div class="d-flex align-center">
              <img src="~/assets/images/setting-user.jpg" width="50" alt="" class="mr-4" />
              <h3>{{ item.name }}</h3>
            </div>
            <div>
              <v-checkbox />
            </div>
          </div>
        </div>
      </div>
    </v-card>
    <div class="select-service-btn-container">
      <v-btn color="#002478" class="select-service-btn">Select (3) </v-btn>
    </div>
  </div>
</template>

<script>
export default ({
  data() {
    return {
      client: [
        { id: 1, name: 'Annette Black' },
        { id: 1, name: 'Annette Black' },
        { id: 1, name: 'Annette Black' },
        { id: 1, name: 'Annette Black' },
        { id: 1, name: 'Annette Black' },
        { id: 1, name: 'Annette Black' },
        { id: 1, name: 'Annette Black' },
        { id: 1, name: 'Annette Black' },
        { id: 1, name: 'Annette Black' },
      ],
    }
  },
  props: {
    showStaff: { type: Boolean, required: true }
  }
})
</script>

<style scoped>
.side-bar-container {
  height: 100vh;
  overflow: hidden;
  position: absolute;
  right: 0;
  top: 0;
  width: 35rem;
  z-index: 120;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2rem .8rem 1rem;
  cursor: pointer;
}

.sidebar-card-main {
  height: 76vh;
  overflow-y: scroll;
  padding: 0 2rem;
}

.sidebar-card-content {
  padding: 1rem 0;
}

.select-service-btn-container {
  background-color: #fff;
  border-top: 0.1rem solid #002478;
  position: sticky;
  bottom: 0;
  right: 0;
  display: flex;
  padding: 0.8rem 1.2rem;
  z-index: 111;
}

.side-bar-container:before {
  position: fixed;
  content: '';
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  z-index: 0;
}

.sidebar-search-container {
  align-items: center;
  border: 1px solid #566a7f;
  border-radius: 20rem;
  color: #566a7f99;
  display: flex;
  justify-content: space-between;
  margin: 0 1rem;
  padding-right: 1rem;
}

.sidebar-search-container input {
  border: none;
  border-radius: 20rem;
  flex: 1;
  font-size: 1.2rem;
  outline: none;
  padding: 0.8rem 2rem;
}

.card-title-text {
  color: #002478;
  font-size: 1.4rem;
  font-weight: 700;
}

.client_list {
  align-items: center;
  border-top: 1px solid var(--border-color);
  display: flex;
  padding-top: 1rem;
}

.client_list img {
  border-radius: 10rem;
  margin-right: 1rem;
}

.staff-sidebar .client_list h3 {
  color: var(--blue-font);
}

.select-service-btn {
  color: #fff;
  width: 100%;
}

@media(max-width:950px) {
  .side-bar-container {
    width: 100%;
    position: fixed;
  }

  .sidebar-card-main {
    height: 69vh;
  }
}
</style>