<template>
  <div class="app-card-main" v-for="(data, index) in dataItem" :key="data.id">
    <div class="cardHeading">
      <h2 class="dates">{{ index }}</h2>
      <div class="d-flex col-g1 ai-c mt-1">
        <p class="totalAppt">Total Appointments : <span>{{ data.length }}</span></p>
        <p class="revenue totalAppt">Total Revenue : <span>{{ totalRev(data) }}</span></p>
      </div>
    </div>
    <div class="app-card" v-for="item in data" :key="index"
      :style="'background-color:' + (getBackColor(item)) + ';border-left: .5rem solid' + getDarkColor(getBackColor(item))">
      <div class="d-flex jc-sb ph-1 ai-c">
        <p>App ID : {{ item.appointment_id }}</p>
        <h2 class="confirm" v-if="item.status == 1">Confirm</h2>
        <h2 class="confirm" v-if="item.status == 2">Finish</h2>
        <h2 class="confirm" v-if="item.status == 3">No Show</h2>
        <h2 class="confirm font-red" v-if="item.status == 4">Cancel</h2>
      </div>
      <div class="details ph-1">
        <div class="d-flex ai-c">
          <v-icon icon="mdi-map-marker-outline" size="18" color="#566A7F"></v-icon>
          <p class="loc id">{{ item.location.name }}</p>
        </div>
        <div class="details__ d-flex jc-sb ai-c">
          <div class="left">
            <p class="times">{{ item.appointment_services[0].start_time }} - {{ item.appointment_services[0].end_time }}
            </p>
            <h3 class="name-" :style="{ color: getDarkColor(getBackColor(item)) }">{{
              item.appointment_services[0].service?.name }}</h3>
            <div class="d-flex ai-c col-g0 pT-0">
              <div class="img-box">
                <img v-if='item.appointment_services[0].staff.image' :src="item.appointment_services[0].staff.image" />
                <div v-else :src="item.appointment_services[0].staff.image" class="first-n-circle">{{
                  item.appointment_services[0].staff?.name.at() }}</div>
              </div>
              <p class="img-name id" :style="{ color: getDarkColor(getBackColor(item)) }">{{
                item.appointment_services[0].staff?.name }}</p>
            </div>
          </div>
          <div class="right" v-if="item.customer">
            <div class="staff-img">
              <img v-if="item.customer.image" class="rounded-circle " :src="item.customer.image" />
              <div v-else class="first-n-circle ">{{ item.customer.name.toUpperCase().at(0) }}</div>
            </div>
            <p class="staff-name id">{{ item.customer.name }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  dataItem: { type: Object },
  cond: { type: String }
})

const totalRev = (items) => {
  let sum = 0;
  items.forEach(e => {
    sum = sum + e.amount;
  });
  return sum;
}

const getDarkColor = (color) => {
  let darkColor = '#82A859';
  if (color == '#FBD4D4') {
    darkColor = '#F86161';
  } else if (color == '#E5FFC9') {
    darkColor = '#82A859';
  } else if (color == '#FFFBD7') {
    darkColor = '#FFDA16';
  } else if (color == '#FED5ED') {
    darkColor = '#FB60BB';
  } else if (color == '#DDFFD6') {
    darkColor = '#28CD03';
  } else if (color == '#FFEAD1') {
    darkColor = '#F79015';
  } else if (color == '#D1FBFF') {
    darkColor = '#1ABCCC';
  } else if (color == '#E4DFFF') {
    darkColor = '#8679D0';
  } else if (color == '#DAE1F0') {
    darkColor = '#566A7F';
  } else if (color == '#D2E3FF') {
    darkColor = '#2765CB';
  } else if (color == '#FFD4F1') {
    darkColor = '#BB298A';
  } else if (color == '#F3D9FF') {
    darkColor = '#A156C4';
  }
  return darkColor;
}

const getBackColor = (item) => {
  return props.cond ? (item.appointment_services[0].staff ? item.appointment_services[0].staff.color : '#E5FFC9') : (item.appointment_services[0].service ? item.appointment_services[0].service.color : '#E5FFC9')
}
</script>

<style scoped>
.pT-0 {
  padding-top: 0.5rem;
}

.cardHeading {
  padding-bottom: 0.5rem;
}

.staff-name {
  padding-top: 0.8rem;
}

.col-g0 {
  column-gap: 0.5rem
}

.app-card {
  border-radius: 0.625rem;
  width: 100%;
  padding: 1rem 0;
  margin-bottom: 1.5rem;
}

.confirm {
  color: #47C43C;
  font-size: 1.2rem;
  font-weight: 500;
  background: #C8FFC3;
  border-radius: 3.2rem;
  padding: 0.2rem 0.88rem;
}

.id {
  color: var(--black-text-color);
  font-size: var(--font-size-x-small);
  font-weight: var(--font-weight-normal);
}

.font-red {
  color: var(--red-font) !important;
  background: #FDD0D0 !important;
}

.details {
  border-top: 1px solid rgba(86, 106, 127, 0.30);
  margin-top: 0.8rem;
  padding-top: 0.5rem;
}

.times {
  color: var(--primary-color);
  font-size: .9rem;
  font-weight: var(--font-weight-medium);
  padding-top: 0.5rem;
}

.name- {
  font-size: 1rem;
  font-weight: 500;
  padding-top: 0.81rem;
}

.right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.staff-img {
  width: 4rem;
  height: 4rem;
  font-size: .9rem;
  font-weight: 400;
  font-size: 1.5rem;
}

.first-n-circle {
  background-color: var(--primary-color);
  color: white;
  height: 100%;
  display: grid;
  place-items: center;
  width: 100%;
  border-radius: 50%;
  text-transform: uppercase;
}

.staff-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.img-box {
  width: 2rem;
  height: 2rem;
}

.img-box img {
  width: 100%;
}

.totalAppt {
  color: var(--black-text-color);
  font-size: var(--font-size-x-small);
  font-weight: var(--font-weight-normal);
}

.totalAppt span {
  font-weight: var(--font-weight-medium);
}

.dates {
  color: var(--primary-color);
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-large);
  margin-top: 1rem;
}
</style>