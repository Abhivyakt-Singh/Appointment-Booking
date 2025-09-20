<template>
    <!-- Main membership application sidebar container -->
    <div class="side-bar-container sale-sidebar appointment-sidebar edit-item-sidebar"
        v-if="currentView == 'apply-membership'">
        <v-card style="height:100vh">
            <!-- Header section with navigation and title -->
            <div class="sidebar-header">
                <v-icon @click="handleCurrentViewClick('new-sale')" icon="mdi-arrow-left" size="24"
                    color="#566A7F" />
                <p class="card-title-text">
                    Apply a {{ type == 0 ? 'membership service' : 'package' }}
                </p>
                <v-icon icon="mdi-close" size="24" color="#566A7F" @click="handleCurrentViewClick('new-sale')" />
            </div>

            <!-- Main content section with membership/package details -->
            <div class="sidebar-card-content">
                <div class="sidebar-card-main cancel-sale-container" v-for="mem in details">
                    <!-- VIP Card component displaying membership/package info -->
                    <VipCard :membershipDetails="mem" :type="type" />

                    <!-- Service groups and application options -->
                    <div class="cancel-text-container_">
                        <div v-for="group in mem.service_group">
                            <div v-for="items in group">
                                <!-- Individual service item with apply button -->
                                <div class="items__box ai-c jc-sb">
                                    <p>{{ selectedService.name }} ({{ items.qty }} remaining)</p>
                                    <div class="apply_btn-" @click="apply(mem, items)">
                                        <p>Apply</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script setup>
import VipCard from "../../../components/quick-sale/sidebar/vip-card.vue";

const props = defineProps({
    currentView: { type: String },  // Controls view visibility
    type: { type: String },  // Determines membership or package type
    details: { type: Object },  // Contains membership/package details
    selectedService: { type: Object }  // Currently selected service
});

// Event emitter initialization
const emit = defineEmits(['current-view-update', 'apply']);

// View navigation handler
const handleCurrentViewClick = (view) => {
    emit('current-view-update', view);
}

// Membership/package application handler
const apply = (detail, item) => {
    item.qty = item.qty - 1;  // Decrease available quantity
    emit('apply', { detail, item });  // Emit apply event with details
    handleCurrentViewClick('new-sale');  // Return to sale view
}

// Filter membership details based on selected service
onBeforeMount(async () => {
    props.details.forEach(e => {
        let newGroup = [];
        e.service_group.forEach(f => {
            let isIncluded = false;
            f[0].service.forEach(s => {
                if (s.name.replace(/\s+/g, '') == props.selectedService.name.replace(/\s+/g, '')) {
                    isIncluded = true;
                }
            });
            if (isIncluded) {
                newGroup.push(f);
            }
        });
        e.service_group = newGroup;
    });
});
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.select-service-btn-container {
    flex-direction: row !important;
    column-gap: 1rem;
}

.select-service-btn {
    flex: 1;
}

.sidebar-card-content {
    height: 100%;
}

.cancel-sale-container {
    height: auto !important;
}

.container-card_ {
    padding-bottom: 15rem;
    margin: 0 2rem;
}

.items__box {
    display: flex !important;
    margin-top: 1.4rem;
}

.items__box p {
    color: #566A7F;
    font-size: 1.2rem;
    font-weight: 600;
}

.apply_btn- {
    border-radius: 0.5rem;
    color: #002478;
    width: 7rem;
    padding: 0.4rem 1rem;
    text-align: center;
    cursor: pointer;
    border: 1px solid #002478;
}

.active {
    background: #002478;
    color: #fff
}

.apply_btn- p {
    font-size: 1rem;
    font-weight: 700;
}
</style>