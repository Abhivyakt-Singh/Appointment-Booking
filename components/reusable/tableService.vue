<template>
    <div>
        <div class="card-title-subText table-heading card_title_ capitalize-first">
            {{ name }}
            <div class="-round-indicator">
                <span class="-round-indicator-text">{{ serviceCount }}</span>
            </div>
        </div>
        <table class="resource-table staff-table">
            <tbody class="staff-tbody">
                <tr class="table-row-mobile mobileHide" v-for="item in services" :key="item.id">
                    <td class="green-border td-one" :style="{
                        borderLeft: `3px solid ${color} !important`,
                        paddingLeft: '1rem',
                        justifyContent: 'flex-start',
                    }">
                        <div class="capitalize-first"> {{ item.name }}</div>
                    </td>
                    <td class="td-two end__ from__pricing" v-if="item.price_options">
                        {{
                            priceOptionValue(item.price_options)
                                .has_processing_time
                                ? +priceOptionValue(item.price_options).setup_time +
                                +priceOptionValue(item.price_options)
                                    .processing_time +
                                +priceOptionValue(item.price_options).finish_time
                                : priceOptionValue(item.price_options).duration
                        }}
                        Min
                    </td>
                    <td v-else class="td-two end__ from__pricing">-</td>
                    <td class="td-three" style="padding-left: 1rem;" v-if="item.price_options">
                        From {{ businessState?.currency }}{{ priceOptionValue(item.price_options).price }}
                    </td>
                    <td class="td-three" style="padding-left: 1rem;" v-else>-</td>
                </tr>

                <tr v-ripple class="table-row-mobile desktopHide" v-for="item in services" :key="item.id">
                    <td class="green-border td-one" :style="{ paddingLeft: '1rem' }">
                        <div class="capitalize-first">{{ item.name }}</div>
                    </td>
                    <td class="td-three" style="padding-left: 1rem" v-if="item.price_options">
                        From ${{ priceOptionValue(item.price_options).price }}
                    </td>
                    <td class="td-three" style="padding-left: 1rem" v-else>-</td>

                    <td class="td-two" style="padding-left: 1.2rem; text-align: start;" v-if="item.price_options">
                        {{
                            priceOptionValue(item.price_options)
                                .has_processing_time
                                ? +priceOptionValue(item.price_options).setup_time +
                                +priceOptionValue(item.price_options)
                                    .processing_time +
                                +priceOptionValue(item.price_options).finish_time
                                : priceOptionValue(item.price_options).duration
                        }}
                        Min
                    </td>
                    <td class="td-two" style="padding-left: 1.2rem; text-align: start;" v-else>-</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup>
const props = defineProps({
    name: { type: String, required: true },
    serviceCount: { type: Number, required: true },
    services: { type: Array, required: true },
    color: { type: String, required: true },
});

const priceOptionValue = (priceOptions) => priceOptions?.sort((a, b) => a.price - b.price)[0];
</script>

<style scoped src="../../pages/client/client.css" />
<style scoped src="../../pages/setting/resource/resource.css" />
<style scoped src="../../pages//setting/location/location.css" />
<style scoped>
.staff-table {
    display: flex;
    flex-direction: column;
    padding: 0 0.5rem;
    width: 100%;
}

.staff-tbody {
    display: flex;
    flex-direction: column;
    margin-bottom: 1.5rem;
    row-gap: 1rem;
}

.table-row-mobile {
    display: grid;
    grid-template-columns: 4.5fr 2.5fr 1.5fr;
    align-items: center;
    margin-bottom: 0.5rem;
}

.from__pricing {
    font-size: var(--font-size-small);
    color: var(--black-text-color);
    font-weight: var(--font-weight-normal);
}

.table-row-mobile td {
    display: flex;
    align-items: center;
}

.desktopHide {
    display: none;
}

.card_title_ {
    display: flex;
    align-items: center;
    -moz-column-gap: 0.5rem;
    column-gap: 0.5rem;
}

@media (max-width: 950px) {
    .table-row-mobile {
        display: grid;
        grid-template-rows: repeat(2, 1fr);
        grid-template-columns: 1fr 1fr;
        margin-bottom: 1rem;
    }

    .table-row-mobile td {
        height: 1.5rem !important;
    }

    .end__ {
        display: flex;
        justify-content: flex-end;
        width: 100% !important;
        padding-right: 0 !important;
    }

    .from__pricing {
        font-size: 1rem;
    }

    .mobileHide {
        display: none;
    }

    .td-three {
        justify-self: flex-end;
    }

    .resource-table tbody tr td:first-child {
        font-size: var(--font-size-small) !important;
        font-weight: var(--font-weight-bold);
    }

    .resource-table tbody tr td:nth-child(3) {
        font-size: var(--font-size-x-small) !important;
        color: var(--black-text-color);
        font-weight: var(--font-weight-normal);
    }

    .td-three {
        color: var(--blue-font);
        font-size: var(--font-size-small);
        font-weight: var(--font-weight-semibold);
    }

    .card-title-subText {
        font-size: var(--font-size-medium);
    }
}
</style>