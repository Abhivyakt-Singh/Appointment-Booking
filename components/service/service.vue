<template>
  <div v-if="showService" class="side-bar-container service-sidebar">
    <v-card>
      <div class="sidebar-header">
        <v-icon icon="mdi-keyboard-backspace" size="24" color="#566A7F" @click="showService = false" />
        <p class="card-title-text">Select Services</p>
        <p />
      </div>
      <div class="sidebar-card-content">
        <div class="sidebar-search-container">
          <input placeholder="Search services..." type="search">
          <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
        </div>
        <div class="sidebar-card-main">
          <div class="select-all-container">
            <v-checkbox class="radio-lable" label="Select All" />
          </div>
          <v-card v-for="item in items" class="card-content">
            <div class="select-container d-flex align-center">
              <v-checkbox class="radio-lable" label="Braids(3)" />
            </div>
            <div class="select-content-container">
              <div v-for="item in items" :key="item.id" v-ripple class="select-service" @click="selectedServicefun">
                <div class="service-content">
                  <v-checkbox />
                  <div class="badge" />
                  <div class="service-text-container">
                    <h6>Bohemian Box Braids (3 Options)</h6>
                    <p>45 Min</p>
                  </div>
                </div>
                <p class="service-price">
                  From $25.00
                </p>
              </div>
            </div>
          </v-card>
        </div>
        <div class="select-service-btn-container">
          <v-btn color="#002478" class="select-service-btn" @click="selectedItemFun">Select (3) </v-btn>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script>
export default ({
  props: {
    showService: { type: Boolean, required: true },
  },
  data() {
    return {
      items: [
        { id: 1 },
        { id: 1 },
        { id: 1 },
        { id: 1 },
        { id: 1 },
        { id: 1 },
        { id: 1 },
        { id: 1 },
      ],
    }
  },
  methods: {
    selectedItemFun() {
      this.$emit('callparentFun');
    }
  }
})
</script>

<style scoped>
.side-bar-container {
  height: 100vh;
  width: 35rem;
  position: absolute;
  right: 0;
  top: 0;
  overflow: hidden;
  z-index: 120;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.8rem 1rem;
  cursor: pointer;
}

.sidebar-card-content {
  padding: 1rem 0;
}

.sidebar-card-main {
  height: 80vh;
  overflow-y: scroll;
  padding: 0 2rem;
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

.select-all-container {
  border-bottom: 0.1rem solid #566a7fcc;
  padding-top: 1rem;
}

.card-title-text {
  color: #002478;
  font-size: 1.4rem;
  font-weight: 700;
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

.radio-lable,
.radio-v {
  color: #002478;
  font-size: 1.2rem;
  font-weight: 600;
}

.card-content {
  margin: 1rem 0;
}

.select-container {
  border-bottom: 0.1rem solid #979797;
  padding: 0.5rem 0;
}

.select-service {
  align-items: center;
  border-bottom: 0.1rem solid #d9d9d9;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  padding-right: 1.5rem;
}

.service-content {
  align-items: stretch;
  display: flex;
}

.radio-v {
  padding-left: 0.6rem;
}

.service-price {
  color: #002478;
  font-size: 1rem;
  font-weight: 500;
}

.badge {
  background-color: #82c43c;
  margin: 0.5rem 0.5rem 0.5rem 0;
  width: 0.1rem;
}

.service-text-container {
  padding: 0.5rem;
}

.service-text-container h6 {
  color: #566a7f;
  font-size: 1rem;
  font-weight: 500;
}

.service-text-container p {
  color: #566a7fcc;
  font-size: .9rem;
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
    height: 75vh;
  }
}
</style>