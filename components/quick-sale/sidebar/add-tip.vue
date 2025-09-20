<template>
    <!-- Staff selection sidebar view -->
    <template v-if="stateView == 'staff'">
        <StaffSideBar 
            :removeSelf="!isPermissionGrantHandler('assign_tip_self')" 
            context="quick-sale"
            :currentViewBack="'null'" 
            @current-view-update="enableStaffView" 
            :currentView="'staff-list'"
            :handleStaffUpdate="handleStaffUpdate" 
        />
    </template>

    <!-- Main tip management view -->
    <template v-else>
        <div v-if="currentView === 'add-tip'" class="side-bar-container edit-item-sidebar sale-sidebar">
            <v-card style="height:100vh">
                <!-- Header section with navigation and title -->
                <div class="sidebar-header">
                    <div>
                        <v-icon @click="handleCurrentViewClick('new-sale')" icon="mdi-arrow-left" size="24" color="#566A7F" />
                    </div>
                    <p class="card-title-text">Add Tip</p>
                </div>

                <!-- Main content area for tip management -->
                <div class="sidebar-card-content">
                    <div class="sidebar-card-main">
                        <!-- Tip entries list with staff selection and amount input -->
                        <div v-for="(tip, index) in TipsList">
                            <div class="add-tip-container">
                                <!-- Staff selection dropdown -->
                                <Select 
                                    placeholder="Select Staff" 
                                    :name="tip?.staff?.name"
                                    @get-select="isPermissionGrantHandler('assign_tip_other') ? enableStaffView(index) : null"
                                    :url="tip?.staff?.image" 
                                    style="margin-bottom:0" 
                                />
                                <!-- Tip amount input field -->
                                <v-text-field 
                                    rounded 
                                    class="details-input amount-input" 
                                    type="number" 
                                    color="#002478"
                                    :prefix="props.currency" 
                                    v-model="tip.amount" 
                                    label="Amount"
                                    variant="outlined" 
                                />
                            </div>
                        </div>

                        <!-- Loading indicator for staff list -->
                        <v-progress-circular 
                            v-if="LoadingStaffList" 
                            style="margin: 3rem auto; display: block;" 
                            indeterminate 
                            color="#002478" 
                            size="22" 
                            width="2.2" 
                        />

                        <!-- Add new tip button -->
                        <div 
                            v-if="isPermissionGrantHandler('assign_tip_other') && !LoadingStaffList" 
                            @click="addTip()" 
                            v-ripple
                            class="add_another"
                        >
                            <div class="add-btn cursor-pointer">
                                <v-icon size="28">mdi-plus-circle-outline</v-icon>
                                <h3>{{ TipsList.length > 0 ? "Add Another" : "Add" }}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </v-card>

            <!-- Save button -->
            <div class="select-service-btn-container">
                <v-btn @click="Save()" color="#002478" class="select-service-btn">
                    <p>Save</p>
                </v-btn>
            </div>
        </div>
        <ToastModal />
    </template>
</template>

<script setup>
import { useToasterStore } from "@/store/toaster";
import { useAuthStore } from "~/store/auth";
import { useLocationStore } from "~/store/location";
import { useTipsList } from "~/store/tips";
import StaffSideBar from '@/components/calendar/sidebar/staff.vue'
import Select from "@/components/select/component.vue"

// Reactive state variables
const stateView = ref('null');  // Controls view state between staff selection and tip management
const tipIndex = ref(null);  // Tracks currently selected tip index
const staffList = ref([]);  // Stores list of available staff members
const LoadingStaffList = ref(false);  // Loading state for staff list

const authStore = useAuthStore();
const toasterStore = useToasterStore();
const locationStore = useLocationStore();
const { TipsList, addTipInList } = useTipsList();

const props = defineProps({
    currentView: { type: String },
    currency: { type: String },
    tips: { type: Array },
    itemsList: { type: Array },
    handleUpdateTips: { type: Function }
});

// Event emitter definition
const emit = defineEmits(['current-view-update', 'current-view-update-back']);

// View navigation handler
const handleCurrentViewClick = (view) => {
    if (view === 'staff-list') {
        emit('current-view-update-back', 'add-tip');
    } else if (view === 'new-sale') {
        emit('current-view-update-back', 'new-sale');
    }
    emit('current-view-update', view);
}

// Staff selection update handler
const handleStaffUpdate = (data) => {
    TipsList[tipIndex.value].staff = {
        id: data.id,
        name: data.name
    }
}

// Toggle staff selection view
const enableStaffView = (index) => {
    if (stateView.value == 'null') {
        stateView.value = 'staff';
        tipIndex.value = index;
    } else {
        stateView.value = 'null'
        tipIndex.value = null;
    }
}

// Add new tip entry to list
const addTip = () => {
    if (isPermissionGrantHandler('assign_tip_self')) {
        addTipInList({
            staff: {
                id: authStore.user.staff.id,
                name: authStore.user.name
            },
            amount: ''
        });
    } else {
        addTipInList({
            staff: {
                id: staffList.value[0].id,
                name: staffList.value[0].name,
            },
            amount: ''
        });
    }
}

// Check for existing staff tips and update accordingly
const checkIfStaffExists = (staff, amount) => {
    let isExists = 0;
    TipsList.forEach(e => {
        if (e.staff.id == staff.id) {
            e.amount = parseInt(e.amount) + parseInt(amount);
            isExists = 1;
        }
    });
    if (isExists === 0) {
        addTipInList({
            staff: staff,
            amount: amount
        });
    }
}

// Save tips and validate amounts
const Save = () => {
    let status = 0;
    TipsList.forEach(e => {
        if (e.amount <= 0) {
            status = 1;
        }
    });
    if (status === 1) {
        toasterStore.error({
            text: "Amount Should be greater than 0",
        });
        return;
    }
    props.handleUpdateTips(TipsList);
    handleCurrentViewClick('new-sale');
}

onBeforeMount(async () => {
    // Fetch staff list if self-assignment not permitted
    if (!isPermissionGrantHandler('assign_tip_self')) {
        LoadingStaffList.value = true;
        let { data } = await getLocationStaffs({
            location_id: locationStore.locationId ? locationStore.locationId : 1
        });

        data = data.filter(staff => staff.id !== authStore.user.staff.id);
        staffList.value = data;
        LoadingStaffList.value = false;
        return;
    };
});

onMounted(() => {
    // Initialize tips list based on permissions and existing data
    if (!isPermissionGrantHandler('assign_tip_self')) return;
    if (props.tips.length === 0) {
        props.itemsList.forEach(e => {
            checkIfStaffExists(e.staff, 0);
        });
    } else {
        props.tips.forEach(e => {
            checkIfStaffExists(e.staff, e.amount);
        });
    }
})
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.sidebar-header {
    display: grid;
    grid-template-columns: 1fr 5fr 1fr;
}

.card-title-text {
    display: flex;
    justify-content: center;
}

.add-tip-container {
    display: flex;
    align-items: flex-end;
    column-gap: 1rem;
    margin-top: 1rem;
}

.add-btn {
    color: #002478;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    column-gap: .5rem;
    justify-content: center;
    margin-top: 3rem;
    padding: 1rem;
}

.sale-sidebar:before {
    position: fixed;
    content: "";
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.6);
    z-index: 0;
}

.sidebar-card-main {
    height: calc(100vh - 10rem) !important;
    padding-bottom: 1rem !important;
}

@media (max-width: 950px) {
    :deep(.v-input--density-default) {
        --v-input-control-height: 62px !important;
    }

    .select-container {
        height: 5rem;
    }
}
</style>