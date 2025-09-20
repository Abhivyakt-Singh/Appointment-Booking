<template>
  <div class="gallery-main">
    <div class="item" v-for="item in images" @click="selectImage(item)">
      <img :src="item.image" />
      <p class="capitalize-first">{{ item.name }}</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    images: { type: Array },
    selectImage: Function
  },
};
</script>

<style scoped>
.gallery-main {
  justify-content: space-between;
  padding: 2rem;
  display: grid;
  grid-template-columns: repeat(3, 2fr);
  column-gap: 5rem;
  row-gap: 6rem;
}

.item img {
  width: 100%;
  height: 100%;
  border-radius: 10px;
}

p {
  color: var(--primary-color);
  text-align: center;
  font-size: var(--font-size-x-medium);
  font-weight: var(--font-weight-bold);
}

.item {
  height: 26rem;
  border-radius: 10px;
}

@media (max-width: 950px) {
  .gallery-main {
    grid-template-columns: repeat(2, 2fr);
    row-gap: 4rem;
    column-gap: 2rem;
  }

  .item {
    height: 15rem;
  }
}
</style>