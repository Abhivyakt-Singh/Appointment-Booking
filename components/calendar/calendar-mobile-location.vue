<template>
    <div class="container">
        <!-- Mobile header component -->
        <MobileHeader v-on:update-child="btnClick" title="Settings" />
        <div class="main-view">
            <!-- Location Item 1 -->
            <div v-ripple class="f-row mt1 cal-view-container-main">
                <div class="fcc" v-html="ILoc1" />
                <div>
                    <div class="location-container px">
                        <div class="location-box">
                            <p class="location-text">Westheimer/Wilcrest</p>
                            <p>11382 Westheimer Rd , Houston , Tx 77077</p>
                        </div>
                        <v-radio value="1"></v-radio>
                    </div>
                </div>
            </div>
            <div v-ripple class="f-row mt1 cal-view-container-main">
                <div class="fcc" v-html="ILoc2" />
                <div>
                    <div class="location-container px">
                        <div class="location-box">
                            <p class="location-text">Westheimer/Wilcrest</p>
                            <p>11382 Westheimer Rd , Houston , Tx 77077</p>
                        </div>
                        <v-radio value="1"></v-radio>
                    </div>
                </div>
            </div>
            <div v-ripple class="f-row mt1 cal-view-container-main">
                <div class="fcc" v-html="ILoc3" />
                <div>
                    <div class="location-container px">
                        <div class="location-box">
                            <p class="location-text">Westheimer/Wilcrest</p>
                            <p>11382 Westheimer Rd , Houston , Tx 77077</p>
                        </div>
                        <v-radio value="1"></v-radio>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import MobileHeader from '@/components/calendar/mobile-header.vue';
import { ILoc1, ILoc2, ILoc3 } from '../../assets/svg/svgs';

// Emits an event to update the current view.
const emit = defineEmits(['updateCurrentView'])

// Function to handle button click and emit the update event.
function btnClick(params) {
    emit('updateCurrentView', params)
}
</script>

<style scoped>
.container {
    background-color: #fff;
    position: absolute;
    z-index: 1111;
    top: 0;
    left: 0;
    right: 0;
    height: 100vh;
}

.mt1 {
    margin-top: 1rem;
}

.px {
    padding: .5rem 1.5rem;
}

.main-view {
    padding: .5rem 1rem;
}

.f-row {
    display: flex;
    align-items: center;
    column-gap: 1.5rem;
}

.fcc {
    display: flex;
    align-items: center;
    justify-content: center;
}

.cal-view-container-main {
    display: flex;
    align-items: center;
    column-gap: 0rem;
}

.location-container {
    display: flex;
    align-items: center;
    column-gap: 2.5rem;
}

.location-box {
    color: #566A7F;
}

.location-box .location-text {
    font-size: 1.2rem;
    font-weight: 600;
}

.v-selection-control {
    flex: 0 !important;
}
</style>