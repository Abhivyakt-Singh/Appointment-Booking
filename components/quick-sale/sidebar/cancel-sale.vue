<template>
    <div class="side-bar-container sale-sidebar
    appointment-sidebar
    edit-item-sidebar" v-if="currentView === 'cancel-sale'">
        <v-card style="height:100vh">
            <div class="sidebar-card-content">
                <div class="sidebar-card-main cancel-sale-container">
                    <div v-html="IConfirm" />
                    <div class="cancel-text-container_">
                        <h4>Cancel Sale ? </h4>
                        <p>
                            If you cancel this sale the transaction will not be processed
                        </p>
                    </div>
                </div>
            </div>
        </v-card>
        <div class="select-service-btn-container">
            <v-btn @click="handleCurrentViewClick(currentViewBack || 'new-sale')" color="#002478" class="select-service-btn"
                variant="outlined">
                <p class="delete_text" style="color:rgb(0, 36, 120)">Go Back</p>
            </v-btn>
            <v-btn @click="handleCurrentViewClick(null || 'quick-sale')" color="#002478" class="select-service-btn">
                <p>Cancel Sale</p>
            </v-btn>
        </div>
    </div>
</template>

<script setup>
import { IConfirm } from '~/assets/svg/svgs';

const props = defineProps({
    currentView: { type: String },
    currentViewBack: { type: String, required: false }
})

const emit = defineEmits(['current-view-update']);

const handleCurrentViewClick = (view) => {
    emit('current-view-update', view);
}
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
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.cancel-text-container_ h4 {
    color: #002478;
    font-size: 1.8rem;
    text-align: center;
    margin-top: 2rem;
}

.cancel-text-container_ p {
    color: #566A7F;
    font-size: 1.1rem;
    text-align: center;
    margin-top: .5rem;
}
</style>