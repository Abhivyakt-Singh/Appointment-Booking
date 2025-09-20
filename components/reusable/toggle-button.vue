<template>
  <div class="toggle_main">
    <label class="switch">
      <input type="checkbox" v-model="isSwitchOn" @change="toggleSwitch" />
      <span class="slider round" />
    </label>
    <p :class="{ active: isSwitchOn, inActive: !isSwitchOn }" style="margin-left: .5rem;">
      {{ isSwitchOn ? "Active" : "Inactive" }}
    </p>
  </div>
</template>

<script setup>
const props = defineProps({
  isSwitchOn: { type: Boolean, required: false },
});
const emit = defineEmits(['update'])
const isSwitchOn = ref(false);

function toggleSwitch() {
  emit('update', isSwitchOn.value)
}

onBeforeMount(async () => {
  isSwitchOn.value = props.isSwitchOn == 1 ? true : false;
});
</script>

<style scoped>
.switch {
  position: relative;
  display: inline-block;
  width: 45px;
  height: 25px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #566a7f;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 19.5px;
  width: 19.5px;
  left: 2px;
  bottom: 3px;
  background-color: white;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

input:checked+.slider {
  background-color: #00be70;
}

input:focus+.slider {
  box-shadow: 0 0 1px #d450bc;
}

input:checked+.slider:before {
  transform: translateX(19px);
}

.slider.round {
  border-radius: 35px;
  width: 43px;
  height: 25px;
}

.slider.round:before {
  border-radius: 50%;
}

.toggle_main {
  display: flex;
  align-items: center;
}

.active {
  color: #00be70;
}

.inActive {
  color: var(--red-font);
}

p {
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-medium);
}
</style>