<template>
    <div class="ps_container">
        <div @click="showCalendar = true" v-ripple class="select-date-container__">
            <p>{{ formattedDate || 'Select Date' }}</p>
            <v-icon size="22" color="#002478">mdi-calendar</v-icon>
        </div>
        <VCalendar :attributes='attributes' @dayclick="handleDateClick" v-model="date" v-if="showCalendar"
            :is-dark="false" mode="date" style=" position:absolute; z-index:1111; width:100%; right:0; left:0;" />
        <div v-if="showCalendar" class="date-picker-faded_" @click="showCalendar = !showCalendar" />
    </div>
</template>

<script setup>
const emit = defineEmits(['get-updated-date']);

const props = defineProps({
    selectedDate: { type: String }
});

const showCalendar = ref(false);
const date_ = ref(new Date);
const attributes = ref([
    {
        key: 'today',
        dates: new Date(),
        highlight: true,
        highlight: {
            color: 'rgb(0, 36, 120)',
            fillMode: 'light',
        }
    }
]);

const handleDateClick = ({ date }) => {
    date_.value = date
    showCalendar.value = false;
    emit('get-updated-date', formattedDate)
}

const formattedDate = computed(() => {
    const options = {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    };
    return date_.value.toLocaleDateString("en-US", options);
})

onMounted(async () => {
    if (props.selectedDate) {
        date_.value = new Date(props.selectedDate);
    }
})
</script>

<style scoped>
.ps_container {
    position: relative;
}

.select-date-container__ {
    margin-top: .2rem;
    box-shadow: 0px 1px 6px 0px #00000040;
    padding: 1.5rem 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-radius: .5rem;
}

.select-date-container__>p {
    color: #002478;
    font-size: 1.2rem;
    font-weight: 600;
}

.date-picker-faded_ {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 12
}
</style>