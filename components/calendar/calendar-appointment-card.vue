<template>
    <div>
        <template v-if="appointment">
            <!-- Appointment Card -->
            <div class="appointment-card" :style="{
                top: appointment.marginTop,
                width: appointment.width,
                left: appointment.left,
                height: appointment.height,
                backgroundColor: appointment.backgroundColor,
                'border-left': '.5rem solid' + getDarkColor(appointment.backgroundColor)
            }"
                @click="handleAppointmentSelected(appointment)">
                <div class="time-container">
                    <p class="time">
                        {{ appointment.start_time }} - {{ appointment.end_time }}
                    </p>
                </div>
                <div>
                    <h5 class="service-name" :style="{
                        color: getDarkColor(appointment.backgroundColor)
                    }">
                        {{ truncateText(appointment?.service?.name, 20) }}
                    </h5>
                    <p class="client-name" :style="{
                        color: getDarkColor(appointment.backgroundColor)
                    }">
                        By {{ appointment?.staff.name }}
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
        handleAppointmentSelected: Function
    },
    methods: {
        truncateText(text, maxLength) {
            // Truncates text if it exceeds maxLength
            if (text && text.length > maxLength) {
                return text.slice(0, maxLength) + '...';
            }
            return text;
        },
        getDarkColor(color) {
            // Returns a darker shade of the provided color
            // Could be optimized with a switch statement or a color mapping object
            let darkColor = '#82A859';
            if (color == '#FBD4D4') {
                darkColor = '#F86161';
            } else if (color == '#E5FFC9') {
                darkColor = '#82A859';
            } else if (color == '#FFFBD7') {
                darkColor = '#FFDA16';
            } else if (color == '#FED5ED') {
                darkColor = '#FB60BB';
            } else if (color == '#DDFFD6') {
                darkColor = '#28CD03';
            } else if (color == '#FFEAD1') {
                darkColor = '#F79015';
            } else if (color == '#D1FBFF') {
                darkColor = '#1ABCCC';
            } else if (color == '#E4DFFF') {
                darkColor = '#8679D0';
            } else if (color == '#DAE1F0') {
                darkColor = '#566A7F';
            } else if (color == '#D2E3FF') {
                darkColor = '#2765CB';
            } else if (color == '#FFD4F1') {
                darkColor = '#BB298A';
            } else if (color == '#F3D9FF') {
                darkColor = '#A156C4';
            }
            return darkColor;
        }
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
    font-size: 1.4rem;
    font-weight: 500;
}
.client-name {
    font-size: 1.2rem;
    font-weight: 400;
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