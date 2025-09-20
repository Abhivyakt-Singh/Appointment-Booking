<template>
    <div class="calendar-time-row-box break-time">
        <div v-for="_item in ['0', '10', '20', '30', '40', '50']" :class="_item === '0' && 'bt-none'" class="time-row-lines"
            @mouseover="(e) => showNumber(e, _item)" @mouseout="hideNumber" @click="() => {
                handleCreateNewApptClick(childItem, item.time, _item);
                hadleCurrentViewClick('new-appointment');
            }">
        </div>
    </div>
</template>

<script>
export default {
    props: {
        childItem: { required: false },
        item: { required: false },
        handleCreateNewApptClick: Function,
        hadleCurrentViewClick: Function
    },
    methods: {
        showNumber(event, _) {
            // Get the time from the item prop and split it into parts
            let getTime = this?.item?.time?.split(' ');
            const value = getTime?.[0];
            const [hours, minutes] = value.split(':').map(Number);

            // Calculate the new time based on the increment
            const incrementMinutes = Number(_);
            const totalMinutes = hours * 60 + minutes + incrementMinutes;
            const newHours = Math.floor(totalMinutes / 60);
            const newMinutes = totalMinutes % 60;

            // Format the new time
            let newTime = `${String(newHours).padStart(2, '0')}:${String(newMinutes).padStart(2, '0')}`;
            if (getTime[1]) {
                newTime = newTime + ' ' + getTime?.[1]; // Add AM/PM if it exists
            }

            // Set the data-value attribute to display the new time
            event.target.setAttribute('data-value', newTime);
        },
        hideNumber(event) {
            // Remove the data-value attribute to hide the time
            event.target.removeAttribute('data-value');
        },
        hadleCurrentViewClick(params) {
            // Emit an event to update the current view
            this.$emit('current-view-update', params);
        }
    }
}
</script>

<style scoped>
.bt-none {
    border-top: none;
}
.calendar-time-row-box {
    height: 10rem;
    min-width: 10rem;
    align-self: center;
    border: 0.1rem solid #566A7F99;
    display: flex;
    border-left: none;
    border-top: none;
    border-bottom: none;
    flex-direction: column;
    justify-content: space-between;
    cursor: pointer;
    flex: 1;
    position: relative;
}
.break-time {
    border-color: #566A7F66;
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
}
.time-row-lines {
    flex: 1;
    border-top: .1rem solid #566A7F33;
    width: 100%;
    position: relative;
    background-color: #071c4d14;
}
.time-row-lines::after {
    content: attr(data-value);
    opacity: 0;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #EFEFFF;
    color: #071c4d;
    font-size: 1.2rem;
    font-weight: 700;
}
.time-row-lines:hover::after {
    opacity: 1;
}
@media (max-width:950px) {
    .calendar-time-row-box {
        height: 8.5rem;
        min-width: 25rem;
    }
}
</style>