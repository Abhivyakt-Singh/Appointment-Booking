<template>
  <div class="staff-container">
    <h5 class="staff-name">{{ item }}</h5>
  </div>
</template>

<script>
export default {
  props: {
    item: { type: String, required: true },
  },
}
</script>

<style scoped>
.staff-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  column-gap: 0.5rem;
  min-width: 10rem;
  flex: 1;
  padding: 1.2rem 0;
  border-right: .1rem solid #e2e2ea;
  border-left: .1rem solid #e2e2ea;
}

.staff-name {
  color: #002478;
  font-weight: 500;
  font-size: 1.4rem;
}

@media (max-width:950px) {
  .staff-name {
    color: #566a7f;
    font-weight: 500;
    font-size: 1.2rem;
  }
}
</style>