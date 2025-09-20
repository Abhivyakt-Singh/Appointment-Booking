<template>
    <div class="service-card" v-for="(item, index) in servicesData" :key="index">
        <div class="service-title-contianer">
            <h4 class="service-title capitalize-first">{{ item.name }}</h4>
            <div class="-round-indicator">
                <span class="-round-indicator-text">{{ item.services.length }}</span>
            </div>
        </div>
        <div class="radio-card-container" v-for="(ser, index) in item.services" :key="index">
            <div class="service-row-card">
                <div class="service-row_">
                    <div class="toggle-">
                        <div class="toggle-btn">
                            <v-switch v-model="ser.payment_type" :true-value="1" :false-value="0" inset color="#00be70"
                                class="custom-switch" @update:modelValue="changeUpdations(ser)" />
                        </div>
                        <div class="service-name-container">
                            <div class="service-name sr-nm-dp capitalize-first">{{ ser.name }}</div>
                            <div class="service-text">
                                {{ minPricingOption(ser.price_options).duration }} min
                            </div>
                        </div>
                    </div>
                    <div class="service-price-container">
                        <div class="service-price-">
                            ${{ minPricingOption(ser.price_options).price }}
                        </div>
                    </div>
                </div>
                <div class="service-row__">
                    <div />
                    <div class="box__">
                        <div class="tabs_">
                            <div class="left" @click="ser.deposit_type = 0"
                                :class="ser.deposit_type === 0 && 'box-active-left'">
                                <p class="percentage" :class="ser.deposit_type === 0 && 'active-text'">%</p>
                            </div>
                            <div class="right" @click="ser.deposit_type = 1"
                                :class="ser.deposit_type === 1 && 'box-active'">
                                <p class="percentage" :class="ser.deposit_type === 1 && 'active-text'">$</p>
                            </div>
                        </div>
                        <div class="input-container">
                            <v-text-field class="details-input" density="comfortable" color="#002478"
                                label="Deposit amount" variant="outlined"
                                @keyup="calculateAmount(ser, ser.deposit_type, $event)" />
                        </div>
                    </div>
                    <div class="service-price-container">
                        <div class="service-price-">${{ ser.min_amount }}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { updateServiceDeposite } = useService();

const props = defineProps({
    servicesData: { type: Object }
});

const minPricingOption = (options) => {
    let min = options[0];
    options.forEach(op => {
        if (min.price >= op.price) {
            min = op;
        }
    });
    return min;
}

const calculateAmount = (ser, type, amount) => {
    if (amount.target.value != '') {
        if (type == 0) {
            let price = minPricingOption(ser.price_options).price;
            ser.min_amount = price * parseInt(amount.target.value) / 100;
        } else {
            ser.min_amount = parseInt(amount.target.value);
        }
        changeUpdations(ser);
    }
}

const changeUpdations = async (ser) => {
    await updateServiceDeposite({
        payment_type: ser.payment_type,
        deposit_type: ser.deposit_type,
        min_amount: ser.min_amount,
        service_id: ser.id
    });
}
</script>

<style scoped>
.service-name-container {
    padding-left: 1rem;
}

.toggle-btn {
    border-right: 0.3rem solid var(--pink-border);
}

.toggle- {
    display: flex;
    align-items: center;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

.radio-container {
    border: .1rem solid var(--primary-color);
    border-radius: 3rem;
    width: 1.8rem;
    height: 1.8rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: .5rem;
}

.service-row__ {
    display: grid;
    grid-template-columns: 2fr 5.5fr 1fr;
    align-items: center;
}

.box-active-left {
    background-color: var(--primary-color) !important;
    border-top-left-radius: 0.5rem;
    border-bottom-left-radius: 0.5rem;
}

.box-active {
    background-color: var(--primary-color) !important;
    border-top-right-radius: 0.5rem;
    border-bottom-right-radius: 0.5rem;
}

.active-text {
    color: var(--text-white-color) !important;
}

.tabs_ {
    width: 40%;
    border-radius: 0.5rem;
    border: 1px solid var(--gray-border-color);
    background: var(--card-background-color);
    display: flex;
    align-items: center;
    text-align: center;
}

.left {
    width: 50%;
    border-right: 1px solid var(--gray-border-color);
    cursor: pointer;
}

.right {
    width: 50%;
    cursor: pointer;
}

.percentage {
    font-size: var(--font-size-medium);
    padding: 1rem 0;
    color: var(--primary-color);
}

.input-container {
    width: 100%;
}

.box__ {
    column-gap: 2rem;
    align-items: center;
    display: flex;
}

.active-staff-radio {
    background-color: var(--primary-color);
}

.radio-card-container {
    display: flex;
    align-items: center;
    column-gap: .5rem;
    padding-top: 1rem;
}

.service-row-card {
    box-shadow: var(--shadow);
    margin-top: .5rem;
    flex: 1;
    border-radius: 0.6rem;
    padding: 0.8rem;
}

.service-card {
    margin-top: .5rem;
    background-color: #fff;
    border-radius: .2rem;
}

.box-shadow {
    box-shadow: 0 1px 4px var(--shadow);
}

.service-row_ {
    align-items: center;
    justify-content: space-between;
    border-radius: .2rem;
    display: grid;
    grid-template-columns: 6fr 2fr;
}

.service-title-contianer {
    display: flex;
    align-items: center;
    justify-self: flex-start;
    column-gap: .5rem;
    cursor: pointer;
}

.service-title {
    font-size: var(--font-size-small);
    color: var(--primary-color);
}

.service-name {
    color: var(--black-text-color);
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-medium);
}

.service-text {
    font-size: var(--font-size-x-small);
    color: var(--text-color);
}

.service-price-container {
    text-align: end;
}

.service-price- {
    color: var(--primary-color);
    font-size: var(--font-size-x-small);
    font-weight: var(--font-weight-bold);
}


@media (min-width:950px) {
    .service-title {
        font-size: var(--font-size-medium);
    }

    .service-name {
        font-size: var(--font-size-medium);
    }

    .service-text {
        font-size: var(--font-size-small);
    }

    .service-price- {
        font-size: var(--font-size-xxx-small);
    }

    .circle-container {
        width: 2.5rem;
        height: 2.5rem;
    }

    .circle-container h5 {
        font-size: var(--font-size-small);
    }
}
</style>