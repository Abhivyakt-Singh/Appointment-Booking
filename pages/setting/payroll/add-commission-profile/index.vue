<template>
  <v-form class="main">
    <NewHeader fromPage="Setting" title="Payroll" subtitle="Add Commission Profile" toPage="/setting"
      toCenterPage="/setting/payroll/" rightArrow="true" />
    <MobileHeader title="Add Commission Profile" fromPage="/setting/payroll/commission-profile" blank=" " />

    <div class="card-container">
      <div class="card-main">
        <div class="content-container">
          <div class="info-left none">
            <h5>Promo Codelkjf</h5>
          </div>

          <v-card class="input-card">
            <v-radio-group v-model="activeWindow" class="mb-4" inline>
              <v-radio label="Commission by target" :value="windows.commissionByTarget" @click="toggleActiveWindow" />

              <v-radio label="Commission by item" :value="windows.commissionByItem" @click="toggleActiveWindow" />
            </v-radio-group>

            <v-text-field class="details-input mb-4" density="comfortable" color="#002478" label="Profile Name *"
              variant="outlined" style="border-radius: 10px !important;" />

            <div v-if="activeWindow === windows.commissionByTarget">
              <div class="input-container">
                <v-select class="details-input mb-4" density="comfortable" :items="['fixed']"
                  label="Calculation Interval*" color="#002478" variant="outlined" />

                <v-select class="details-input mb-4" density="comfortable" multiple
                  :items="['Package', 'Service', 'Membership']" label="Qualifying Item" color="#002478"
                  variant="outlined" />
              </div>
            </div>

            <v-switch label="Include tax amount into incentive calculation" inset />
          </v-card>
        </div>

        <div class="content-container" v-if="activeWindow === windows.commissionByTarget">
          <div class="info-left">
            <h5>Target Tier</h5>
          </div>

          <v-card class="input-card">
            <v-switch label="Cascading commission" inset />

            <v-card class="mt-4" v-for="(commissionForm, index) in commissionForms" :key="index">
              <div>
                <div class="d-flex align-center commision-list list-head border-b hide-border-b-mob">
                  <div>From({{ commissionForm.commissionUnit }})</div>
                  <div>To({{ commissionForm.commissionUnit }})</div>

                  <div class="none">Commission By</div>
                  <div class="none">Comm Value</div>
                  <v-icon v-if="index !== 0" class="close-icon" size="22" color="#f00"
                    @click="deleteCommissionForm(index)">mdi-close</v-icon>
                </div>
                <div class="d-flex align-center commision-list ">
                  <div>
                    <v-text-field v-model="commissionForm.from" type="number" :disabled="index === 0"
                      @change="handleFromChange(index)" :value="commissionForm.from" class="details-input"
                      density="comfortable" color="#002478" variant="outlined" placeholder="0.00" />
                  </div>

                  <div>
                    <v-text-field v-model="commissionForm.to" type="number"
                      :disabled="index === commissionForms.length - 1" @change="handleToChange(index)"
                      :value="commissionForm.to" class="details-input" density="comfortable" color="#002478"
                      variant="outlined" placeholder="∞" />
                  </div>

                  <div class="none">
                    <div class="flex-grow-1 d-flex align-center commission">
                      <p class="text-btn">{{ commissionForm.commissionUnit }}</p>
                      <v-text-field type="number" v-model="commissionForm.commission" :value="commissionForm.commission"
                        class="details-input divContent" density="comfortable" color="#002478" variant="outlined"
                        placeholder="0.00" />
                    </div>
                  </div>

                  <div class="none">
                    <div class="change-btn d-flex align-center">
                      <p :class="{ active: commissionForm.commissionUnit === commUnits.percentage }"
                        @click="toggleCommissionUnit(index, commUnits.percentage)">
                        {{ commUnits.percentage }}
                      </p>
                      <p :class="{ active: commissionForm.commissionUnit === commUnits.currency }"
                        @click="toggleCommissionUnit(index, commUnits.currency)">
                        {{ commUnits.currency }}
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              <!-- For mobile only -->
              <div class="hide-desktop" style="border-top: none">
                <div class="d-flex align-center commision-list list-head">
                  <div>Commission By</div>
                  <div>Comm Value</div>
                </div>

                <div class="d-flex align-center commision-list">
                  <div>
                    <div class="flex-grow-1 d-flex align-center commission">
                      <p class="text-btn">{{ commissionForm.commissionUnit }}</p>
                      <v-text-field type="number" v-model="commissionForm.commission" :value="commissionForm.commission"
                        class="details-input divContent" density="comfortable" color="#002478" variant="outlined"
                        placeholder="0.00" />
                    </div>
                  </div>

                  <div>
                    <div class="change-btn d-flex align-center">
                      <p :class="{ active: commissionForm.commissionUnit === commUnits.percentage }"
                        @click="toggleCommissionUnit(index, commUnits.percentage)">
                        {{ commUnits.percentage }}
                      </p>
                      <p :class="{ active: commissionForm.commissionUnit === commUnits.currency }"
                        @click="toggleCommissionUnit(index, commUnits.currency)">
                        {{ commUnits.currency }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </v-card>

            <div class="d-flex align-center justify-space-between mt-4">
              <div class="blue-font font-weight-bold add-icon cursor-pointer" @click="addCommissionForm">
                <v-icon>mdi-plus-circle-outline</v-icon> Add Commission
              </div>
              <v-btn class="save-btn">Submit</v-btn>
            </div>
          </v-card>
        </div>

        <div class="content-container commissionByItem" v-if="activeWindow === windows.commissionByItem">
          <div class="info-left none"></div>
          <v-card class="input-card commission-by-item">
            <v-table>
              <thead>
                <tr>
                  <th class="text-left">
                    <div class="select-width">
                      <v-select class="details-input" density="comfortable" label="Select"
                        :items="optionsCommissionByItem" color="#002478" variant="outlined"
                        v-model="selectedOptionCommissionByItem"
                        @update:model-value="handleSelectedCommissionByItemChange" />
                    </div>
                  </th>
                  <th class="text-left">Price</th>
                  <th class="text-left">
                    <div class="d-flex align-center thead-flex">
                      <div class="select-inner-width">
                        <v-select class="details-input" density="comfortable" label="By" v-model="commissionByUnit"
                          :items="optionsCommissionByUnit" color="#002478" variant="outlined" />
                      </div>
                      <div class="input-width">
                        <v-text-field class="details-input" density="comfortable" color="#002478" variant="outlined"
                          v-model="applyToAllCommission" />
                      </div>
                      <v-btn class="save-btn apply-btn" @click="applyCommissionToAll">Apply All</v-btn>
                    </div>
                  </th>
                  <th class="text-left">Commission</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="currentSelectedCommissionByItem" v-for="(item, index) in currentSelectedCommissionByItem.item"
                  :key="item.itemName">
                  <td class="text-left">{{ item.itemName }}</td>
                  <td>{{ currency }} {{ item.price }}</td>
                  <td class="d-flex align-center justify-center">
                    <div class="change-btn d-flex align-center">
                      <p :class="{ active: item.commissionUnit === commUnits.percentage }"
                        @click="toggleCommissionUnitCommissionByTarget(index, commUnits.percentage)">
                        {{ commUnits.percentage }}
                      </p>
                      <p :class="{ active: item.commissionUnit === commUnits.currency }"
                        @click="toggleCommissionUnitCommissionByTarget(index, commUnits.currency)">
                        {{ commUnits.currency }}
                      </p>
                    </div>

                    <div class="d-flex align-center commission commission-width ml-2">
                      <p class="text-btn divContent">{{ item.commissionUnit }}</p>
                      <v-text-field type="number" class="details-input divContent" density="comfortable" color="#002478"
                        variant="outlined" v-model="item.commissionByValue"
                        @input="calculateCommission(index)"></v-text-field>
                    </div>
                  </td>
                  <td>{{ currency }} {{ Number(item.commission).toFixed(2) }}</td>
                </tr>
              </tbody>
            </v-table>

            <div class="loader" v-if="loadingSelectedCommissionByItem">
              <v-progress-circular color="#002478" indeterminate />
            </div>

            <div v-if="currentSelectedCommissionByItem" class="text-right mt-4 submit-container">
              <v-btn class="save-btn">Submit</v-btn>
            </div>
          </v-card>
        </div>
      </div>
    </div>
  </v-form>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import NewHeader from "../../../../components/setting/newHeader.vue";
import useFetchApi from "~/composables/useFetchApi";

definePageMeta({ layout: false });

const currency = ref("$");   // State to track the selected currency.
// Window options.
const windows = {
  commissionByTarget: "Commission by target",
  commissionByItem: "Commission by item",
};
// Commission units.
const commUnits = {
  percentage: "%",
  currency: currency.value,
};
const activeWindow = ref(windows.commissionByTarget);   // State to track the active window.

const loadingSelectedCommissionByItem = ref(false);
const previousSelectedCommissionByItem = ref([]);
const currentSelectedCommissionByItem = ref(null);
const commissionByUnit = ref(null);
const applyToAllCommission = ref(null);
const selectedOptionCommissionByItem = ref(null);
// State to track all commission forms.
const commissionForms = ref([
  {
    to: null,
    from: 0.00,
    commission: null,
    commissionUnit: commUnits.percentage,
  },
]);
const optionsCommissionByItem = ['Service', 'Product', 'Package', 'Membership', 'Gift Card'];
const optionsCommissionByUnit = [commUnits.percentage, commUnits.currency];


const showLoader = () => loadingSelectedCommissionByItem.value = true;
const hideLoader = () => loadingSelectedCommissionByItem.value = false;

const calculateCommission = (index) => {
  let calculatedCommission;

  if (currentSelectedCommissionByItem.value.item[index].commissionUnit === commUnits.percentage) {
    calculatedCommission = (Number((currentSelectedCommissionByItem.value.item[index].commissionByValue)) / 100) * Number(currentSelectedCommissionByItem.value.item[index].price);
  } else {
    calculatedCommission = currentSelectedCommissionByItem.value.item[index].commissionByValue;
  }

  currentSelectedCommissionByItem.value.item[index].commission = calculatedCommission;
};

const applyCommissionToAll = () => {
  if (!applyToAllCommission.value || !currentSelectedCommissionByItem.value || !commissionByUnit.value) {
    return;
  }

  applyToAllCommission.value = Number(applyToAllCommission.value);

  currentSelectedCommissionByItem.value.item.forEach(item => {
    if (commissionByUnit.value === commUnits.percentage) {
      item.commissionUnit = commUnits.percentage;
      item.commission = (applyToAllCommission.value / 100) * Number(item.price);
      item.commissionByValue = applyToAllCommission.value;
    } else {
      item.commissionUnit = commUnits.currency;
      item.commission = applyToAllCommission.value;
    }
    item.commissionByValue = applyToAllCommission.value;
  });
};

const toggleCommissionUnitCommissionByTarget = (index, unit) => {
  if (!currentSelectedCommissionByItem.value) return;

  currentSelectedCommissionByItem.value.item[index].commissionUnit = unit;
  calculateCommission(index);
}

const handleSelectedCommissionByItemChange = async (newVal) => {
  showLoader();

  const index = previousSelectedCommissionByItem.value.findIndex(item => item.name === newVal);

  if (index !== -1) {
    currentSelectedCommissionByItem.value = previousSelectedCommissionByItem.value[index];
    hideLoader();
    return;
  }

  if (newVal === currentSelectedCommissionByItem.value?.name) return;

  currentSelectedCommissionByItem.value = null;
  commissionByUnit.value = optionsCommissionByUnit[0];
  applyToAllCommission.value = null;

  if (newVal === "Service") {
    const res = await useFetchApi("/service/category_with_services");

    if (!res.status) return;

    const item = {
      name: "Service",
      item: []
    }

    res.data.forEach(d => {
      d.services.forEach(serv => {
        item.item.push({
          id: serv.id,
          itemName: serv.name,
          price: serv.price_options[0].price,
          commission: 0,
          commissionByValue: null,
          commissionUnit: commUnits.percentage,
        })
      })
    });

    currentSelectedCommissionByItem.value = item;
  } else if (newVal === "Product") {
    const res = await useFetchApi("/product/list");

    if (!res.status) return;

    const item = {
      name: "Product",
      item: []
    }

    res.data.forEach(d => {
      item.item.push({
        id: d.id,
        itemName: d.name,
        price: Number(d.purchase_cost),
        commission: 0,
        commissionByValue: null,
        commissionUnit: commUnits.percentage,
      })
    });
    currentSelectedCommissionByItem.value = item;
  } else if (newVal === "Package") {
    const res = await useFetchApi("/package/list");
    if (!res.status) return;

    const item = {
      name: "Package",
      item: []
    }

    res.data.forEach(d => {
      item.item.push({
        id: d.id,
        itemName: d.name,
        price: Number(d.price),
        commission: 0,
        commissionByValue: null,
        commissionUnit: commUnits.percentage,
      })
    });
    currentSelectedCommissionByItem.value = item;
  } else if (newVal === "Membership") {
    const res = await useFetchApi("/membership/list");

    if (!res.status) return;

    const item = {
      name: "Membership",
      item: []
    }

    res.data.forEach(d => {
      item.item.push({
        id: d.id,
        itemName: d.name,
        price: Number(d.price),
        commission: 0,
        commissionByValue: null,
        commissionUnit: commUnits.percentage,
      })
    });
    currentSelectedCommissionByItem.value = item;
  } else if (newVal === "Gift Card") {
    const res = await useFetchApi("/giftcard/list");

    if (!res.status) return;

    const item = {
      name: "Gift Card",
      item: []
    }

    res.data.forEach(d => {
      item.item.push({
        id: d.id,
        itemName: d.name,
        price: Number(d.price),
        commission: 0,
        commissionByValue: null,
        commissionUnit: commUnits.percentage,
      })
    });
    currentSelectedCommissionByItem.value = item;
  }

  if (index === -1) {
    if (currentSelectedCommissionByItem.value) {
      previousSelectedCommissionByItem.value.push(currentSelectedCommissionByItem.value);
    }
  } else {
    previousSelectedCommissionByItem.value[index] = currentSelectedCommissionByItem.value;
  }

  hideLoader();
};

const updateTo = (index, value) => {
  commissionForms.value[index].to = value;
}

const updateFrom = (index, value) => {
  commissionForms.value[index].from = value;
}

// Function to toggle between windows.
const toggleActiveWindow = () => {
  if (activeWindow.value === windows.commissionByTarget) {
    activeWindow.value = windows.commissionByItem;
  } else {
    activeWindow.value = windows.commissionByTarget;
  }
};

// Function to toggle commUnits.
const toggleCommissionUnit = (index, unit) => {
  commissionForms.value[index].commissionUnit = unit;
};

// Function to add a new commission form.
const addCommissionForm = () => {
  const lastCommissionForm = commissionForms.value[commissionForms.value.length - 1];

  updateTo(commissionForms.value.length - 1, Math.round(Number(commissionForms.value[commissionForms.value.length - 1].from) + 100))

  commissionForms.value.push({
    to: null,
    from: Math.round((Number(lastCommissionForm.to) + 0.01) * 100) / 100,
    commission: lastCommissionForm.commission,
    commissionUnit: lastCommissionForm.commissionUnit,
  });
};

// Function to delete a commission form.
const deleteCommissionForm = (index) => {
  commissionForms.value.splice(index, 1);

  if (commissionForms.value.length === 1) {
    // Set the "to" field to null if there's only one commission form.
    commissionForms.value[0].to = null;
  } else {
    if (index >= 1) {
      updateFrom(index, Math.round((Number(commissionForms.value[index - 1].to) + 0.01) * 100) / 100);
    }
  }
};

// Function to handle changes in the "To" field.
const handleToChange = (index) => {
  const currentCommissionForm = commissionForms.value[index];

  if (Number(currentCommissionForm.from) >= Number(currentCommissionForm.to)) {
    const nextCommissionForm = commissionForms.value[index + 1];
    updateTo(index, Math.round(Number(nextCommissionForm.from) - 0.01));
    return;
  }

  updateFrom(index + 1, Math.round((Number(currentCommissionForm.to) + 0.01) * 100) / 100);

  commissionForms.value.forEach((form, formIndex) => {
    if ((formIndex > index) && (Number(form.to) <= Number(currentCommissionForm.to)) && (formIndex !== commissionForms.value.length - 1)) {
      deleteCommissionForm(formIndex);
    }
  });
};

// Function to handle changes in the "From" field.
const handleFromChange = (index) => {
  const currentCommissionForm = commissionForms.value[index];

  updateTo(index - 1, Math.round(Number(currentCommissionForm.from) - 0.01));

  commissionForms.value.forEach((form, formIndex) => {
    if ((formIndex >= index) && (Number(form.from) >= Number(form.to)) && (formIndex !== commissionForms.value.length - 1)) {
      deleteCommissionForm(formIndex);
    } else if ((formIndex < index) && (Number(form.from) >= Number(currentCommissionForm.from))) {
      deleteCommissionForm(formIndex);
    }
  });
};

onMounted(() => {
  commissionByUnit.value = optionsCommissionByUnit[0];
  selectedOptionCommissionByItem.value = optionsCommissionByItem[0];
  handleSelectedCommissionByItemChange(optionsCommissionByItem[0]);
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../../promo-code/add-promocode/add-promocode.css" />
<style scoped src="./add-commission-profile.css" />
<style scoped>
.content-container.commissionByItem {
  column-gap: 0rem;
}

.loader {
  width: fit-content;
  margin: 1rem auto;
}

:deep(.v-field__outline__start) {
  border-top-left-radius: 4px !important;
  border-bottom-left-radius: 4px !important;
}

:deep(.divContent .v-field__outline__start) {
  border-top-left-radius: 0px !important;
  border-bottom-left-radius: 0px !important;
}

:deep(.v-field__outline__end) {
  border-top-right-radius: 4px !important;
  border-bottom-right-radius: 4px !important;
}

.text-btn {
  border-top-left-radius: 4px;
  border-bottom-left-radius: 4px;
}

.change-btn {
  border-radius: 4px;
  overflow: hidden;
}

.save-btn {
  min-width: 140px;
}

.save-btn.apply-btn {
  min-width: auto;
}

.commission-by-item.input-card {
  padding: 1rem 0px;
}

:deep(.commission-by-item .v-table .v-table__wrapper th) {
  padding: 0.5rem;
}

.submit-container {
  padding: 1rem;
}

:deep(.v-table .v-table__wrapper) {
  overflow-y: visible !important;
  overflow-x: auto !important;
}

.v-card.v-theme--light.v-card--density-default.v-card--variant-elevated.input-card.commission-by-item {
  overflow-y: visible !important;
  overflow-x: auto !important;
}

@media (max-width: 950px) {
  .commision-list {
    text-align: center;
    width: 100%;
  }

  .commision-list>div {
    width: 50% !important;
  }

  .commision-list div {
    margin-right: auto;
    margin-left: auto;
  }

  .hide-border-b-mob {
    border-bottom: none !important;
  }

  .close-icon {
    top: auto;
  }

  .input-card {
    margin: 0rem;
    border-radius: 0px;
    box-shadow: none
  }
}
</style>