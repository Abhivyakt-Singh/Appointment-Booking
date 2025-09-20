<template>
    <div class="side-bar-container sale-sidebar">
        <v-card style="height:100vh">
            <div class="sidebar-header">
                <v-icon @click="handleEmit" icon="mdi-close" size="24" color="#566A7F" />
                <p class="card-title-text">Edit. Business Hours</p>
                <p />
            </div>
            <div class="business-sub-header-container">
                <p class="business-sub-header-text">Mon 20 Aug, 2023 - Sat 25 Aug, 2023</p>
            </div>
            <div class="sidebar-card-content">
                <div class="sidebar-card-main">
                    <div v-for="item in [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]" class="day-container-border">
                        <div class="day-container">
                            <div class="day-text-container">
                                <div class="radio-container" :class="true &&
                                    'active-staff-radio'
                                    ">
                                    <v-icon icon="mdi-check" size="18" color="#fff" />
                                </div>
                                <h5 class="day-text">Mon</h5>
                            </div>
                            <v-select :items="items" density="compact" label="Compact" variant="outlined" />
                            <v-select :items="items" density="compact" label="Compact" variant="outlined" />
                            <h5 class="hr-text-">10 HR</h5>
                        </div>
                        <div class="day-container">
                            <div class="day-text-container">
                                <div class="check-icon" />
                                <h5 class="break-text">Break</h5>
                            </div>
                            <v-select :items="items" density="compact" label="Compact" variant="outlined" />
                            <v-select :items="items" density="compact" label="Compact" variant="outlined" />
                            <h5 class="break-text">2H</h5>
                            <v-icon icon="mdi-delete" size="18" color="red" />
                        </div>
                    </div>
                </div>
            </div>
            <div class="select-service-btn-container">
                <v-btn color="#002478" class="select-service-btn">
                    <p>save</p>
                </v-btn>
            </div>
        </v-card>
    </div>
</template>

<script setup>
const emit = defineEmits(['current-view']);

const items = ['Foo', 'Bar', 'Fizz', 'Buzz'];

const handleEmit = () => {
    emit('current-view', 'staff-schedule')
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.sale-sidebar:before {
    position: fixed;
    content: "";
    left: 0;
    top: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
}

.sidebar-card-main {
    padding: 0 .5rem;
}

.sidebar-card-content {
    height: 100%
}

.business-sub-header-container {
    padding: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.business-sub-header-text {
    color: red;
    font-size: 1.2rem;
}

.radio-container {
    width: 1.8rem;
    height: 1.8rem;
    border: 0.1rem solid #002478;
    background-color: #fff;
    border-radius: 10rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.active-staff-radio {
    background-color: #002478 !important;
}

.day-container-border {
    border: .1rem solid #566A7FCC;
    border-radius: .4rem;
    padding: .5rem;
    margin-bottom: 1.5rem;
}

.day-container {
    display: flex;
    align-items: center;
    column-gap: .5rem;
    padding: .5rem 1rem;
}

.day-text-container {
    display: flex;
    align-items: center;
    column-gap: .5rem;
}

.day-text {
    color: #002478;
    font-size: 1.4rem;
}

.hr-text- {
    font-size: 1.4rem;
    color: #566A7F
}

.check-icon {
    width: 1.4rem;
    height: 1.4rem;
}

.break-text {
    font-size: 1.2rem;
    color: #566A7F
}
</style>