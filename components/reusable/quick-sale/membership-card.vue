<template>
    <div v-ripple class="membershipsCard">
      <div class="appointment-card-text-">
          <h2 class="cardTittle">{{ props.item.name }}</h2>
          <p class="mPaymentText">Manual payment due since {{ moment(props.item.service_expiration_time).format(' MMMM D') }}</p>
          <h3 class="serTittle">Services remaining</h3>
          <table style="width: 100%; border: 1px solid #E2E2EA; border-radius: 10px; padding: 1rem; margin-top: 1rem;">
              <thead>
                  <tr>
                  <th><p class="theading text-start">Service</p></th>
                  <th><p class="theading text-end">Remaining</p></th>
                  </tr>
              </thead>
                    <!-- <tr>
                        <th>Service</th>
                        <th>Remaining</th>
                    </tr> -->
              <tr v-for="group in props.item.groups" :key="group.id" class="tableRow">
                  <td>
                      <span class="tableSubtext capitalize-first" v-for="service in group.group_services">{{ service.name }} ,</span>
                  </td>
                  <td class="text-end">
                    <span class="tableSubtext  padding-right">{{ group.qty }}</span>
                  </td>
              </tr>
              <!-- <tr v-for="group in props.item.groups" :key="group.id" class="mT-2">
                  <td>
                      <span class="tableSubtext capitalize-first" v-for="service in group.group_services">{{ service.name }} ,</span>
                  </td>
                  <td class="text-end">
                    <span class="tableSubtext  padding-right">{{ group.qty }}</span>
                  </td>
              </tr> -->
          </table>
          <div>
              <p class="detailsLink">See Full Membership Details</p>
          </div>
      </div>
    </div>
</template>

<script setup>
import moment from "moment";
const props = defineProps({
    item: {
        type: Object,
        required: true,
    }
});
</script>

<style scoped src="../../../pages/new-appointment.css"></style>
<style scoped>
.price-container {
    text-align: center
}

/* .price_ {
    margin-top: .5rem;
    font-size: 1.4rem;
    color: #002478;
}

.appointment-card-text- {
    color: #002478;
} */

/* .appointment-card-text- h2 {
    font-size: 1.2rem;
} */

/* .appointment-card-text- p {
    font-size: 1rem;
    color: #566A7F;
    margin-top: .2rem;
} */
.membershipsCard{
 border: 1px solid #E2E2EA;
 border-radius: 20px;
 padding: 1rem 1.5rem;
}
.cardTittle{
 font-size: var(--font-size-semi-large);
 font-weight: var(--font-weight-medium);
 color: var(--text-color);
}
.mPaymentText{
 font-size: var(--font-size-medium);
 font-weight: var(--font-weight-normal);
 color: var(--text-color);
}
.serTittle{
 font-size: var(--font-size-medium);
 font-weight: var(--font-weight-bold);
 color: var(--text-color);
 margin-top: 1.5rem;
}
.theading{
 font-size: var(--font-size-medium);
 font-weight: var(--font-weight-bold);
 color: var(--text-color);
 padding-bottom: 1.5rem;
}
.tableSubtext{
 font-size: var(--font-size-small);
 font-weight: var(--font-weight-normal);
 color: var(--text-color);
}
.text-end{
 text-align: end !important;
}
.padding-right{
    padding-right: 2rem;
}
.text-start{
 text-align: start;
}
.detailsLink{
 font-size: var(--font-size-medium);
 font-weight: var(--font-weight-normal);
 color: var(--link-text-color);
 text-decoration: underline;
 cursor: pointer;
 margin-top: 1rem;
}
.tableRow{
 position: relative;
}
.tableRow::after{
 border: 1px solid #E2E2EA;
 width: 100%;
 content: "";
 top: -1rem;
 position: absolute;
 left: 0;
}
.mT-1{
 margin-top: 2rem;
}
</style>