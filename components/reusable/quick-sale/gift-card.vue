<template>
    <div v-ripple class="membershipsCard">
            <div class="appointment-card-text-">
                <div class="active__">
                  <h2 class="cardTittle">{{ props.item.name }}</h2>
                  <div class="activeBtn"><p class="activeBtnText">ACTIVE</p></div>
                </div>
                <p class="mPaymentText">Manual payment due since {{ moment(props.item.service_expiration_time).format(' MMMM D') }}</p>
                <h2 class="serTittle">Service Remaining</h2>
                <!-- <table style="width: 100%; border: 1px solid #E2E2EA; border-radius: 10px; padding: 1rem; margin-top: 1rem;">
                    <tr>
                        <th>Service</th>
                    </tr>
                    <tr v-for="group in props.item.groups" :key="group.id">
                        <td><span class="tableSubtext capitalize-first">{{ group.name }}</span></td>
                    </tr>
                </table> -->
                <div v-for="group in props.item.groups" :key="group.id">
                    <div><span class="tableSubtext capitalize-first">{{ group.name }}</span></div>
                </div>
                <div class="giftDetails">
                 <div>
                  <p class="giftBalance">Balance</p>
                  <h4 class="giftBalance_">$100</h4>
                 </div>
                 <div>
                  <p class="giftBalance">Purchase Date</p>
                  <h4 class="giftBalance_">August 17, 2023</h4>
                 </div>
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
    },
    type: {
        type: String
    }
});
</script>

<style scoped src="../../../pages/new-appointment.css"></style>
<style scoped>
.price-container {
    text-align: center
}
.membershipsCard{
 border: 1px solid #E2E2EA;
 border-radius: 20px;
 padding: 1rem 1.5rem;
}
.cardTittle{
 font-size: var(--font-size-semi-large);
 font-weight: var(--font-weight-medium);
 color: var(--text-color);
 text-transform: capitalize;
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
.tableSubtext{
 font-size: var(--font-size-small);
 font-weight: var(--font-weight-normal);
 color: var(--text-color);
}
.text-end{
 text-align: end !important;
}
.text-start{
 text-align: start;
}
.mT-1{
 margin-top: 2rem;
}
.activeBtn{
 background-color: #DDFCDA;
 padding: 0.65rem 1rem;
 border-radius: 2rem;
 width: 7rem;
 cursor: pointer;
}
.activeBtnText{
 color: var(--green);
 font-weight: var(--font-weight-medium);
 font-size: var(--font-size-x-small);
 text-align: center;
}
.active__{
 display: flex;
 align-items: center;
 justify-content: space-between;
}
.giftDetails{
 display: grid;
 grid-template-columns: 1fr 4fr;
 margin-top: 2rem;
}
.giftBalance{
 color: var(--text-color);
 font-weight: var(--font-weight-normal);
 font-size: var(--font-size-small);
}
.giftBalance_{
 color: var(--text-color);
 font-weight: var(--font-weight-bold);
 font-size: var(--font-size-medium);
 margin-top: 0.5rem;
}
</style>