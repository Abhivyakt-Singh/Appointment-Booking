<template>
  <div class="cards-">
    <div class="jc-sb d-flex ai-c">
      <div>
        <p class="card_holder">Card Holder Name</p>
        <h3 class="name_">{{ item.Recipient_fname }} {{ item.Recipient_lname }}</h3>
      </div>
      <div>
        <p class="card_holder balance">Balance</p>
        <h3 class="name_ balance balance-">${{ item.balance }}</h3>
      </div>
    </div>
    <div class="number_">
      <p class="card_holder">Card Number</p>
      <h3 class="name_">{{ itemType == 0 ? item.giftcard_number : '-' }}</h3>
    </div>
    <div class="jc-sb d-flex number_">
      <div>
        <p class="card_holder">Valid From</p>
        <h3 class="name_">{{ moment(item.delivery_date).format('DD/MM/YYYY') }}</h3>
      </div>
      <div>
        <p class="card_holder">Expiry Date</p>
        <h3 class="name_" v-if="itemType == 1">Never</h3>
        <h3 class="name_" v-if="itemType == 0">{{ item.service_expiration_time == 'Never' ? 'Never' :
          moment(item.delivery_date).add(item.service_expiration_time, 'months').format('DD/MM/YYYY') }}</h3>
      </div>
      <div>
        <p class="card_holder">Redeemed</p>
        <h3 class="name_">${{ itemType == 0 ? (item.value - item.balance) : (item.amount - item.balance) }}</h3>
      </div>
      <div>
        <p class="card_holder">Value</p>
        <h3 class="name_">${{ itemType == 0 ? item.value : item.amount }}</h3>
      </div>
    </div>
  </div>

  <div class="redeem-text">
    <p class="card_holder">Redeem Amount</p>
    <div class="input-container" v-if="itemType == 0">
      <v-text-field class="details-input mb-4" density="comfortable" color="#002478" :placeholder="'$' + item.price"
        variant="outlined" v-model="amount" @keyup="selectGiftCard"></v-text-field>
    </div>
    <div class="input-container" v-if="itemType == 1">
      <v-text-field class="details-input mb-4" density="comfortable" color="#002478" :placeholder="'$' + item.balance"
        variant="outlined" v-model="amount" @keyup="selectGiftCard"></v-text-field>
    </div>
    <p v-if="maxError" style="color:red">Entered value Can not be greater than amount</p>
  </div>
</template>

<script setup>
import moment from "moment";

const props = defineProps({
  item: { type: Object },
  itemType: { type: String },
  neededAmount: { type: String }
});

const maxError = ref(false);
const amount = ref(0);
const emit = defineEmits(["update"]);

// Method to handle gift card selection and validation
const selectGiftCard = () => {
  const maxValue = props.itemType == 0 ? props.item.price : props.item.amount;
  maxError.value = false;

  if (amount.value > maxValue || amount.value > parseInt(props.neededAmount)) {
    maxError.value = true;
  }

  emit('update', {
    id: props.item.id,
    type: props.itemType,
    value: amount.value,
    exceed: maxError.value
  });
}

onBeforeMount(async () => {
  const maxValue = props.itemType == 0 ? props.item.balance : props.item.balance;
  // Set initial amount based on neededAmount and maxValue
  amount.value = parseInt(props.neededAmount) > maxValue ? maxValue : parseInt(props.neededAmount);

  emit('update', {
    id: props.item.id,
    type: props.itemType,
    value: amount.value
  });
});
</script>

<style scoped>
.cards- {
  border-radius: 1.25rem;
  border: 1px solid #E2E2EA;
  padding: 1.5rem 1rem;
}
.card_holder {
  color: var(--text-color);
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-normal);
}
.name_ {
  color: var(--text-color);
  font-size: var(--font-size-large);
  font-weight: var(--font-weight-bold);
}
.balance {
  color: var(--primary-color) !important;
}
.balance- {
  font-size: 2.5rem !important;
}
.number_ {
  margin-top: 2.2rem;
}
.redeem-text {
  margin-top: 3.5rem;
}
.input-container {
  display: flex;
  margin-top: 1rem;
}
</style>