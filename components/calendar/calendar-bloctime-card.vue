<template>
    <div>
        <!-- Display the block time card if appointment data exists -->
        <template v-if="appointment">
            <div class="appointment-card" :style="{
                top: appointment.marginTop,
                width: appointment.width,
                left: appointment.left,
                height: appointment.height,
            }"
             @click="handleBlockTimeClick(appointment.appointment_id);"
            >
                <div class="time-container">
                    <p class="time">
                        {{ appointment.start_time }} - {{ appointment.end_time }}
                    </p>
                </div>
                <div>
                    <h5 class="service-name">
                        Block Time
                    </h5>
                    <p class="client-name">
                        {{ appointment.description }}
                    </p>
                </div>
            </div>
        </template>
    </div>
</template>

<script>
export default {
    props: {
        appointment: { type: [Object, null], require: false },
        handleBlockTimeClick: Function
    },
}
</script>

<style scoped>
.appointment-card {
    background-color: #C6E9A1;
    position: absolute;
    word-wrap: break-word;
    bottom: 0;
    z-index: 5;
    padding: .2rem .8rem;
    border-left: .5rem solid #82C43C;
    overflow: scroll;
}

.time-container {
    padding-bottom: .2rem;
}

.time {
    color: #002478;
    font-size: 1rem;
    font-weight: 500;
}

.service-name {
    color: #82C43C;
    font-size: 1.4rem;
    font-weight: 500;
}

.client-name {
    font-size: 1.2rem;
    font-weight: 400;
    color: #82C43C;
}

@media (max-width:950px) {
    .time {
        font-size: .9rem;
    }

    .service-name {
        font-size: 1rem;
    }

    .client-name {
        font-size: .9rem;
    }
}
</style>