<template>
    <div class="service-card" :class="type === 'checkbox' && 'box-shadow'">
        <div class="service-title-contianer">
            <div @click="handleSubSelectAll(!isServiceCatChecked(parentItem), parentItem?.services)"
                v-if="type === 'checkbox'" class="radio-container"
                :class="isServiceCatChecked(parentItem) && 'active-staff-radio'">
                <v-icon icon="mdi-check" size="18" color="#fff" />
            </div>
            <h4 class="service-title capitalize-first">{{ parentItem?.name }}</h4>
            <div class="circle-container">
                <h5>{{ parentItem?.services?.length }}</h5>
            </div>
        </div>
        <div v-for="item in parentItem?.services " class="radio-card-container">
            <div class="service-row-card">
                <div @click="handleServiceType(item)" v-ripple class="service-row_"
                    :style="`border-left:.3rem solid ${item.color}`">
                    <div class="check-box-container">
                        <div v-if="type === 'checkbox'" class="radio-container"
                            :class="isServiceChecked(item?.id) && 'active-staff-radio'">
                            <v-icon icon="mdi-check" size="18" color="#fff" />
                        </div>
                        <div class="service-name-container">
                            <div class="service-name capitalize-first">
                                {{ item?.name }}
                            </div>
                            <div class="service-text">
                                {{
                                    item.price_options.length > 1
                                        ? `(${item.price_options.length}) options`
                                        : `${item.price_options[0]?.duration} min`
                                }}
                            </div>
                        </div>
                    </div>
                    <div class="service-price-container">
                        <div class="service-price-">
                            {{ item.price_options.length > 1 ? "From" : "" }}
                            {{ businessState?.currency }}{{ sortedByPriceValue(item) }}
                        </div>
                        <div v-if="type !== 'checkbox'" class="service-icon-">
                            <v-icon size="22" color="#002478">
                                {{
                                    item.price_options.length <= 1 ? "mdi-chevron-right" : serviceSelected !== item?.id
                                        ? "mdi-chevron-down" : "mdi-chevron-right" }} </v-icon>
                        </div>
                    </div>
                </div>
                <div @click="handleCurrentViewClick(currentViewBack, pricing_item)" v-if="serviceSelected === item?.id"
                    v-for=" pricing_item in item?.price_options " v-ripple class="service-row_ br-n"
                    :style="`border-left:.3rem solid ${item.color}`">
                    <div class="service-name-container">
                        <div class="service-name sr-nm-dp capitalize-first">{{ pricing_item?.fullName }}</div>
                        <div class="service-text">{{ pricing_item?.duration }} min</div>
                    </div>
                    <div class="service-price-container">
                        <div class="service-price-">{{ pricing_item?.price }}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    service: { type: Boolean, required: true },
    handleServiceClick: { type: Function },
    handleCurrentViewClick: { type: Function },
    type: { type: String },
    parentItem: { type: String },
    serviceSelected: { type: String },
    currentViewBack: { type: String },
    handleServiceSelection: { type: Function },
    isChecked: { type: Array },
    selectedServices: { type: Array },
    handleSubSelectAll: { type: Function }
});

const businessState = ref('');

const sortedByPriceValue = (item) => {
    if (!item.price_options.length) {
        return 0;
    }
    if (item.advance_price_options && item.advance_price_options.length > 0) {
        const sortedValue = item.advance_price_options?.sort((a, b) => a.price - b.price);
        return sortedValue[0].price;
    } else {
        const sortedValue = item.price_options?.sort((a, b) => a.price - b.price);
        return sortedValue[0].price;
    }
};

const isServiceChecked = (params) => {
    return props?.isChecked.includes(params)
}

const isServiceCatChecked = (params) => {
    return props?.selectedServices?.filter((cat) => parseInt(cat.category_id) === parseInt(params?.id)).length === params?.services?.length
}

const handleServiceType = (item) => {
    if (props?.type === 'checkbox') {
        props?.handleServiceSelection(!isServiceChecked(item?.id), item)
    } else {
        props?.handleServiceClick(item)
    }
}

onBeforeMount(() => {
    const currency = localStorage.getItem("business")
    businessState.value = JSON.parse(currency || {})
});
</script>

<style scoped>
.radio-container {
    border: .1rem solid #002478;
    border-radius: 3rem;
    width: 1.8rem;
    height: 1.8rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: .5rem;
}

.active-staff-radio {
    background-color: #002478;
}

.radio-card-container {
    display: flex;
    align-items: center;
    column-gap: .5rem;
}

.service-row-card {
    box-shadow: 0 1px 4px #00000040;
    margin-top: .5rem;
    flex: 1
}

.service-card {
    margin-top: .5rem;
    background-color: #fff;
    padding: 1rem;
    border-radius: .2rem;
}

.box-shadow {
    box-shadow: 0 1px 4px #00000040;
}

.service-row_ {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: .4rem .8rem;
    border-radius: .2rem;
    border-bottom: .1rem solid #e2e2ea;
    cursor: pointer;
}

.service-row_:hover {
    background-color: #e9efff;
}

.radio-lable {
    max-width: 3rem;
}

.service-title-contianer {
    display: flex;
    align-items: center;
    justify-self: flex-start;
    column-gap: .5rem;
    cursor: pointer;
}

.service-title {
    font-size: 1.2rem;
    color: #002478;
}

.circle-container {
    background-color: #e9efff;
    border-radius: 10rem;
    width: 2.3rem;
    height: 2.3rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.circle-container h5 {
    color: #002478;
    font-size: 1.1rem;
}

.service-pricing_ {
    background-color: red;
}

.service-price-arrow {
    background-color: yellow;
}

.service-name {
    color: #444053;
    font-size: 1.2rem;
    font-weight: 500;
}

.service-text {
    font-size: 1rem;
    color: #566a7fcc;
}

.service-price-container {
    display: flex;
    align-items: center;
    column-gap: .5rem;
}

.service-price- {
    color: #002478;
    font-size: 1rem;
    font-weight: 600;
}

.br-n {
    border-left: .3rem solid #fff;
}

.sr-nm-dp {
    font-size: 1.025rem;
}

.check-box-container {
    display: flex;
    align-items: center;
    column-gap: .5rem;
}

.radio-lable {
    max-width: 2rem;
}

:deep(.v-checkbox .v-selection-control) {
    min-height: 0;
    max-width: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

@media (min-width:950px) {
    .service-row_ {
        padding: .8rem;
    }

    .service-title {
        font-size: 1.4rem;
    }

    .service-name {
        font-size: 1.4rem;
    }

    .service-text {
        font-size: 1.2rem;
    }

    .service-price- {
        font-size: 1.3rem;
    }

    .circle-container {
        width: 2.5rem;
        height: 2.5rem;
    }

    .circle-container h5 {
        font-size: 1.2rem;
    }
}
</style>