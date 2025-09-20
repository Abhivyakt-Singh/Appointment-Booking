<template>
    <!-- Main gift card selection sidebar container -->
    <div class="side-bar-container sale-sidebar package-sidebar" v-if="currentView === 'gift-card'">
        <v-card style="height:100vh">
            <!-- Header section with navigation and title -->
            <div class="sidebar-header">
                <v-icon @click="handleSideBarBack" icon="mdi-keyboard-backspace mdi" size="24" color="#566A7F" />
                <p class="card-title-text">Select Gift Cards</p>
                <p />
            </div>

            <!-- Main content section -->
            <div class="sidebar-card-content">
                <!-- Search bar section -->
                <v-card-text class="search-bar-container">
                    <div class="search-container">
                        <input placeholder="Search Gift Cards..." type="search" v-model="searchTerm" />
                        <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                    </div>
                </v-card-text>

                <!-- Loading skeleton state -->
                <div v-if="loading" class="mr-2 ml-2">
                    <div v-for="n in 10" :key="n" class="skeleton skeleton-text skeleton-text__body" />
                </div>

                <!-- Gift cards list -->
                <div v-else class="sidebar-card-main" v-for="item in giftCard"
                    @click="handleCurrentView('new-sale', item)">
                    <!-- Individual gift card item -->
                    <div class="card- cursor-pointer d-flex align-center justify-space-between border rounded pa-3 font-color mb-4 shadow">
                        <div class="d-flex align-center">
                            <img src="~/assets/images/gift-card.svg" alt="" width="28" class="mr-4" />
                            <h3 class="capitalize-first product-name">{{ item.name }}</h3>
                        </div>
                        <h2 class="product-name">${{ item.price }}</h2>
                    </div>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script setup>
// Event emitter initialization
const emit = defineEmits(['current-view-update']);
const { getGiftList } = useGiftCard();

const giftCard = ref([]);  // Current filtered gift card list
const allGiftCard = ref([]);  // Complete gift card list
const loading = ref(true);  // Loading state tracker
const searchTerm = ref('');  // Search input state

const props = defineProps({
    currentView: { type: String, required: true },
    toggleSideBarBack: { type: Function },
    currentBackState: { type: String },
    handleSelectGiftCard: Function
});

// Back navigation handler
const handleSideBarBack = () => {
    if (props?.toggleSideBarBack) {
        props?.toggleSideBarBack(props?.currentBackState)
    } else {
        handleCurrentView('new-sale');
    }
};

// Gift card selection and view navigation handler
const handleCurrentView = (params, gift) => {
    if (gift) {
        props.handleSelectGiftCard(gift);
    }
    emit('current-view-update', params);
}

// Initial data fetch
onBeforeMount(async () => {
    loading.value = true;
    const { data } = await getGiftList();
    giftCard.value = data;
    allGiftCard.value = data;
    loading.value = false;
});

// Gift card search functionality
watch(() => searchTerm.value, () => {
    if (searchTerm.value.length > 0) {
        // Filter gift cards based on search term
        let keyword = searchTerm.value.trim().toLowerCase();
        const filteredProduct = allGiftCard.value.filter(({ name }) =>
            name.toLowerCase().includes(keyword)
        );
        giftCard.value = filteredProduct.length ? filteredProduct : [];
    } else {
        // Reset to full gift card list when search is empty
        giftCard.value = allGiftCard.value;
    }
});
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.search-container {
    border: 1px solid #566a7f;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #566a7f99;
    margin: 0.4rem 0 !important;
    padding-right: 1rem;
    border-radius: 20rem;
    width: 90%;
}

.search-container input {
    border: none;
    flex: 1;
    padding: 0.8rem 2rem;
    outline: none;
    border-radius: 20rem;
    font-size: clamp(var(--font-size-small), 2.5vw, var(--font-size-medium));
}

.search-container input::-webkit-input-placeholder {
    font-size: 1.1rem;
    color: #566a7f99;
}

.search-bar-container {
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>
<style scoped>
.card-:hover {
    background-color: #EEF3FF;
}
</style>