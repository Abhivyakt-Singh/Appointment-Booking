<template>
  <div class="main bg-color">
    <MobileHeader title="Gift Card" fromPage="/setting" blank=" " />

    <div class="card-container">
      <NuxtLink to="/setting">
        <v-icon icon="mdi-close" color="#000" size="24" class="close-icon"></v-icon>
      </NuxtLink>
      <div class="card-main position-relative">
        <div class="business-setting">
          <h1 class="text-center title">Gift Card</h1>
          <div class="setting-container">
            <NuxtLink to="/setting/gift-card/manage-giftcard">
              <div>
                <img src="~/assets/images/setting-icons/gift-card.png" alt="business-icon" class="icon" />
                <div class="list-name">
                  <h2>Manage Gift Card</h2>
                  <p>Manage & Create Gift Cards</p>
                </div>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
            </NuxtLink>
          </div>
          <div class="setting-container">
            <NuxtLink to="/setting/gift-card/purchase-giftcard">
              <div>
                <img src="~/assets/images/setting-icons/gift-card.png" alt="business-icon" class="icon" />
                <div class="list-name">
                  <h2>Purchased Gift Card</h2>
                  <p>Show the list of Purchased Gift Cards</p>
                </div>
              </div>
              <v-icon icon="mdi-chevron-right" size="26" color="#566A7F" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MobileHeader from "@/components/reusable/mobile-header.vue";

definePageMeta({ layout: false });
useHead({ title: "Settings/GiftCard" });

export default {
  components: {
    MobileHeader,
  },
};
</script>

<style scoped src="../setting.css" />
<style scoped src="../business-setting/business-setting.css" />
<style scoped>
@media (max-width: 950px) {
  .setting-container a div {
    flex-wrap: wrap;
  }

  .setting-container h2 {
    padding-left: 0;
    font-size: var(--font-size-medium) !important;
  }

  .setting-container p {
    font-size: var(--font-size-xx-small) !important;
  }

  .setting-container {
    height: 7rem;
  }
}
</style>