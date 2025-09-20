<template>
    <div v-ripple class="membershipsCard">
        <div class="appointment-card-text-">
            <div class="appointment-card-text-">
                <div class="active__">
                    <h2 class="cardTittle">{{ props.item.name }}</h2>
                    <div class="bothBtns-">
                        <div class="pencil" v-html="IPencil" />
                        <div class="delete-btn-" @click="previewImage = ''" v-html="IDelete" />
                    </div>
                </div>
                <p class="mPaymentText">Manual payment due since {{
                    moment(props.item.service_expiration_time).format('MMMM D') }}</p>
                <h2 class="serTittle">Service Remaining</h2>
                <table
                    style="width: 100%; border: 1px solid #E2E2EA; border-radius: 10px; padding: 1rem; margin-top: 1rem;">
                    <thead>
                        <tr>
                            <th>
                                <p class="theading text-start">Service</p>
                            </th>
                            <th>
                                <p class="theading text-end">Remaining</p>
                            </th>
                        </tr>
                    </thead>
                    <tr v-for="group in props.item.groups" :key="group.id" class="tableRow">
                        <td>
                            <span class="tableSubtext capitalize-first" v-for="service in group.group_services">{{
                                service.name }} ,</span>
                        </td>
                        <td class="text-end">
                            <span class="tableSubtext  padding-right">{{ group.qty }}</span>
                        </td>
                    </tr>
                </table>
            </div>
            <div class="bothBtns_">
                <div class="bothBtns__">
                    <div
                        class="select-service-btn select-service-btn_  btn-border red-border filter-side-bar-cancel-btn mr-4">
                        <p>Cancel</p>
                    </div>
                    <div color="#002478" class="select-service-btn select-service-btn_ ">
                        <p>Save</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { IPencil, IDelete } from "~/assets/svg/svgs";
import moment from "moment";

const props = defineProps({
    item: { type: Object, required: true }
});
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../pages/quick-sale/quick-sale.css" />
<style scoped src="../../../pages/appointment/appointment.css" />
<style scoped>
.price-container {
    text-align: center
}

.membershipsCard {
    border: 1px solid #E2E2EA;
    border-radius: 20px;
    padding: 1rem 1.5rem;
}

.cardTittle {
    font-size: var(--font-size-semi-large);
    font-weight: var(--font-weight-medium);
    color: var(--text-color);
    text-transform: capitalize;
}

.mPaymentText {
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-normal);
    color: var(--text-color);
}

.serTittle {
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-bold);
    color: var(--text-color);
    margin-top: 1.5rem;
}

.theading {
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-bold);
    color: var(--text-color);
    padding-bottom: 1.5rem;
}

.tableSubtext {
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-normal);
    color: var(--text-color);
}

.text-end {
    text-align: end !important;
}

.padding-right {
    padding-right: 2rem;
}

.text-start {
    text-align: start;
}

.detailsLink {
    font-size: var(--font-size-medium);
    font-weight: var(--font-weight-normal);
    color: var(--link-text-color);
    text-decoration: underline;
    cursor: pointer;
    margin-top: 1rem;
}

.tableRow {
    position: relative;
}

.tableRow::after {
    border: 1px solid #E2E2EA;
    width: 100%;
    content: "";
    top: -1rem;
    position: absolute;
    left: 0;
}

.mT-1 {
    margin-top: 2rem;
}

.active__ {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.bothBtns- {
    display: flex;
    align-items: center;
    column-gap: 0.5rem;
}

.pencil {
    cursor: pointer;
}

.select-service-btn_ {
    background: var(--primary-color) !important;
    text-align: center;
    padding: 0.8rem !important;
    border-radius: 0.5rem;
    cursor: pointer;
}

.red-border {
    background: transparent !important;
}

.select-service-btn_ p {
    font-size: var(--font-size-small) !important;
    font-weight: var(--font-weight-bold) !important;
}

.bothBtns__ {
    display: flex;
    column-gap: 2rem;
    align-items: center;
    width: 20rem;
}

.bothBtns_ {
    display: flex;
    justify-content: flex-end;
    padding-top: 1rem;
}

@media (max-width: 950px) {
    .bothBtns__ {
        width: 100%;
    }
}
</style>