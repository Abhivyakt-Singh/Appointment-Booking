<template>
    <div class="mt-2">
        <p class="text-qty">Quantity</p>
        <div class="quantity-select d-flex">
            <div @click="handleIncDec('minus')" v-ripple class="btn-container d-flex">
                <v-icon icon="mdi-minus" size="24" color="#566A7F" />
            </div>
            <h4>{{ quantity }}</h4>
            <div @click="handleIncDec('plus')" v-ripple class="btn-container d-flex">
                <v-icon icon="mdi-plus" size="24" color="#566A7F" />
            </div>
            <div v-if="hasDollarPercent" class="d-flex col-g1">
                <div class="icon-container">
                    <v-icon icon="mdi-currency-usd" size="22" />
                </div>
                <div class="icon-container">
                    <v-icon icon="mdi-percent-outline " size="22" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    hasDollarPercent: { type: String },
    quantity: { type: Number }
});

const emit = defineEmits(['get-count']);

const quantity = ref(1);

const handleIncDec = (params) => {
    if (params === 'plus') {
        quantity.value = quantity.value + 1
    } else if (quantity.value > 1) {
        quantity.value = quantity.value - 1
    }
    emit('get-count', quantity.value)
}

onMounted(async () => {
    if(props.quantity){
        quantity.value = parseInt(props.quantity);
    }
});
</script>

<style scoped>
.text-qty {
    color: #8E8C8CF0
}

.quantity-select {
    color: #8E8C8CF0;
    border: .1rem solid #8E8C8CF0;
    align-items: center;
    column-gap: 1.6rem;
    padding: .8rem 1.2rem;
    justify-content: space-between;
    font-size: 1.3rem;
    border-radius: .4rem;
}

.btn-container {
    background-color: #fff;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 10rem;
    align-items: center;
    justify-content: center;
    box-shadow: 0px 1px 6px 0px #00000040;
    cursor: pointer;
}

.icon-container {
    padding: .5rem;
}
</style>