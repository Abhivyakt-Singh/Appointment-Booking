<!-- Edit Item Sidebar Component -->
<!-- Allows editing of sale items including price, quantity, staff assignment and discounts -->
<template>
    <template v-if="stateView == 'staff'">
        <StaffSideBar 
            context="quick-sale" 
            :currentViewBack="null" 
            @current-view-update="enableStaffView"
            :currentView="'staff-list'" 
            :handleStaffUpdate="handleStaffUpdate"
            :availabilityObject="{ service: item.name, date }" 
        />
    </template>
    <template v-else>
        <div class="sale-sidebar edit-item-sidebar side-bar-container" v-if="currentView === 'edit-item'">
            <v-card style="height:100vh">
                <div class="sidebar-header">
                    <div>
                        <v-icon @click="handleCurrentViewClick('new-sale')" icon="mdi-arrow-left" size="24" color="#566A7F" />
                    </div>
                    <p class="card-title-text">Edit Item</p>
                </div>
                <div class="sidebar-card-content">
                    <div class="sidebar-card-main mt-4">
                        <div class="d-flex align-center justify-space-between edit-blue_font">
                            <h2 class="capitalize-first">{{ item.name }}</h2>
                        </div>
                        <v-text-field 
                            class="details-input mb-4" 
                            type="number" 
                            density="comfortable" 
                            color="#002478"
                            v-model="price" 
                            :prefix="props.currency" 
                            label="Price" 
                            variant="outlined"
                            :disabled="discountType == 1" 
                        />
                        <div v-if="discountType == 0" class="amount-increase-container">
                            <v-text-field 
                                class="details-input mb-4" 
                                density="comfortable" 
                                color="#002478"
                                v-model="priceMsg" 
                                :readonly="true" 
                            />
                            <v-icon 
                                icon="mdi-close" 
                                size="24" 
                                color="#566A7F" 
                                style="margin-bottom:1rem"
                                @click="price = item.amount;" 
                            />
                        </div>
                        <div v-if="discountType != 0">
                            <v-select 
                                v-model="selectedDiscount" 
                                :items="discounts" 
                                item-title="name" 
                                label="Discount"
                                type="number" 
                                class="select-input" 
                                variant="outlined" 
                                return-object 
                            />
                            <div v-if="selectedDiscount">
                                Selected Discount: {{ selectedDiscount.name }}
                            </div>
                        </div>
                        <template v-if="item.enableQty">
                            <IncDecInput :quantity="item.quantity" @get-count="handleQuantityCount" />
                        </template>
                        <div class="selected-staff position-relative" @click="enableStaffView()">
                            <label>Staff</label>
                            <div class="d-flex align-center justify-space-between staff-content-box">
                                <div class="d-flex align-center">
                                    <img v-if="staff?.image" :src="staff?.image" alt="" class="rounded-circle" width="30" />
                                    <div v-else class="staff-n">{{ staff?.name?.at(0) }}</div>
                                    <h3 class="ml-2 capitalize-first">{{ staff?.name }}</h3>
                                </div>
                                <v-icon size="22" color="#7a7a7a">mdi-menu-down</v-icon>
                            </div>
                        </div>
                    </div>
                </div>
            </v-card>
            <div class="select-service-btn-container">
                <v-btn color="#002478" class="select-service-btn red-border" variant="outlined" @click="removeItem(item.index)">
                    <p class="delete_text" style="color:red">Delete</p>
                </v-btn>
                <v-btn @click="handleSave()" color="#002478" class="select-service-btn">
                    <p>save</p>
                </v-btn>
            </div>
        </div>
    </template>
</template>

<script setup>
import IncDecInput from "../../reusable/inc-dec.vue"
import StaffSideBar from '@/components/calendar/sidebar/staff.vue'

// State management
const price = ref(0);                    // Tracks item price
const quantity = ref(1);                 // Tracks item quantity
const staff = ref(null);                 // Stores selected staff member
const stateView = ref('null');           // Controls view state (staff/edit)
const date = ref(new Date())             // Current date reference
const discounts = ref([]);               // Available discounts list
const selectedDiscount = ref(null);      // Selected discount
const priceMsg = ref('');                // Price adjustment message
const discountType = ref(-1);            // Discount type identifier

const props = defineProps({
    currentView: { type: String },
    item: { type: Object, required: true },
    removeItem: { type: Function },
    handleEditItem: { type: Function },
    currency: { type: String },
});

// Event emitter setup
const emit = defineEmits(['current-view-update']);

// View navigation handler
const handleCurrentViewClick = (view) => {
    emit('current-view-update', view);
}

// Quantity update handler
const handleQuantityCount = (params) => {
    quantity.value = params;
}

// Save changes handler
const handleSave = () => {
    // Construct updated item object
    var obj = props.item;
    obj.amount = price.value;
    obj.quantity = quantity.value;
    obj.staff = staff.value;
    
    // Apply discount calculations
    if (selectedDiscount.value) {
        obj.discountId = selectedDiscount.value.id;
        if (selectedDiscount.value.type == 1) {
            var discountAmt = (selectedDiscount.value.amount / price.value) * 100;
            obj.discount = discountAmt;
        } else {
            obj.discount = selectedDiscount.value.amount;
        }
    }
    props.handleEditItem(obj, props.item.index);
}

// Staff selection handler
const handleStaffUpdate = (data) => {
    staff.value = {
        id: data.id,
        name: data.name
    }
}

// Toggle staff selection view
const enableStaffView = () => {
    stateView.value = stateView.value == 'null' ? 'staff' : 'null';
}

onMounted(async () => {
    // Initialize values from props
    quantity.value = props.item.quantity;
    staff.value = props.item.staff;
    // Adjust amount if discount exists
    if (props.item.discount != 0) {
        props.item.amount = parseInt(props.item.amount) + parseInt(props.item.discount);
    }

    const { getDiscount } = useDiscount();
    const res = await getDiscount();
    if (res.status) {
        discounts.value = [{ id: -1, name: 'No Discount' }];
        res.data.forEach(element => {
            discounts.value.push(element);
        });
        if (props.item.discountId != null) {
            var el = res.data?.find(el => el.id == props.item.discountId)
            if (el) {
                discountType.value = 1;
                selectedDiscount.value = el;
            }
        } else if (props.item.discount != 0) {
            price.value = parseInt(props.item.amount) - parseInt(props.item.discount);
        } else {
            price.value = props.item.amount;
        }
    }
})

watch(price, (nv, ov) => {
    if (selectedDiscount.value == null) {
        if (parseInt(nv) < parseInt(props.item.amount)) {
            priceMsg.value = `Amount is Decreased by ${props.item.amount - nv}`
            selectedDiscount.value = null;
            discountType.value = 0;
        } else if (parseInt(nv) > parseInt(props.item.amount)) {
            priceMsg.value = `Amount is Increased by ${nv - props.item.amount}`
            selectedDiscount.value = null;
            discountType.value = 0;
        } else {
            priceMsg.value = ``;
            discountType.value = -1;
        }
    } else {
        discountType.value = 1;
        priceMsg.value = ``;
    }
    if (parseInt(props.item.amount) != parseInt(price.value)) {
        props.item.discount = parseInt(props.item.amount) - parseInt(price.value);
        props.item.discountId = selectedDiscount.value != null ? selectedDiscount.value.id : null;
    } else {
        props.item.discount = 0;
        props.item.discountId = null;
    }
})

watch(selectedDiscount, (nv, ov) => {
    if (selectedDiscount.value && selectedDiscount.value.id != -1) {
        price.value = parseInt(props.item.amount) - parseInt(selectedDiscount.value.amount);
    } else {
        selectedDiscount.value = null;
        discountType.value = -1;
        priceMsg.value = ``;
        price.value = props.item.amount;
    }
})
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.staff-n {
    text-transform: uppercase;
    display: grid;
    place-items: center;
    margin-right: 1rem;
    height: 21px;
    width: 21px;
    border-radius: 50%;
    font-weight: 600;
    border: 1px solid #002478;
}
.red-border {
    border-color: var(--red-font) !important;
}
.sidebar-header {
    display: grid;
    grid-template-columns: 1fr 5fr 1fr;
}
.card-title-text {
    display: flex;
    justify-content: center;
}
.select-service-btn-container {
    flex-direction: row !important;
    column-gap: 1rem;
}
.select-service-btn {
    flex: 1;
}
.sale-sidebar::before {
    position: fixed;
    content: "";
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.6);
    z-index: 0;
}
.amount-increase-container {
    display: flex;
    align-items: center;
    column-gap: .5rem;
}
.selected-staff {
    cursor: pointer;
    border: 0.5px solid #0005 !important;
    transition: all 300ms ease;
    border-radius: 4px;
    min-height: 5.8rem;
    max-height: 5.8rem !important;
    display: flex;
    align-items: center;
}
.selected-staff label {
    top: -10px;
    left: 12px;
    font-size: 1.2rem;
    background: #fff;
    padding: 0 6px;
    color: #9794a4;
}
.selected-staff:hover {
    border: 0.5px solid #000 !important;
}
.staff-content-box {
    width: 100%;
}
</style>