<template>
  <div style="display: flex; align-items: center; column-gap: 2rem">
    <div class="toggle-box">
      <label class="switch">
        <input type="checkbox" v-model="isSwitchOn" @change="toggleSwitch" />
        <span class="slider round" />
      </label>
    </div>
  </div>
</template>

<script setup>
const isSwitchOn = ref(false);

function toggleSwitch() {
  isSwitchOn.value = !isSwitchOn.value;
}
</script>

<style scoped>
p {
  font-size: 1.2rem;
  font-weight: 500;
}

.on {
  color: #47c43c;
}

.off {
  color: #ff0000;
}

.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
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
  height: 18px;
  width: 18px;
  left: 2px;
  bottom: 3px;
  background-color: white;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

input:checked+.slider {
  background-color: #002478;
}

input:focus+.slider {
  box-shadow: 0 0 1px #d450bc;
}

input:checked+.slider:before {
  transform: translateX(19px);
}

.slider.round {
  border-radius: 34px;
  width: 42px;
  height: 24px;
}

.slider.round:before {
  border-radius: 50%;
}

.toggle-box {
  display: flex;
  align-items: center;
  width: 5rem
}
</style>