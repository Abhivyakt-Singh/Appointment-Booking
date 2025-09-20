<template>
    <div class="side-bar-container sale-sidebar sidebar_card package-sidebar" v-if="currentView === 'addons'">
        <v-card style="height:100vh">
            <div class="sidebar-header">
                <v-icon @click="handleSideBarBack" icon="mdi-keyboard-backspace mdi" size="24" color="#566A7F"/>
                <p class="card-title-text">Select Add-ons</p>
                <p />
            </div>
            <div class="sidebar-card-content mt-4">
                <!-- Loading skeleton -->
                <div v-if="loading">
                    <div class="skeleton skeleton-text skeleton-text__body" v-for="n in 12" :key="n" />
                </div>
                <!-- Add-ons list -->
                <div v-else class="sidebar-card-main">
                    <v-card-text class="search-bar-container">
                        <div class="search-container">
                            <input placeholder="Search Add-ons..." type="search" v-model="searchTerm" />
                            <v-icon icon="mdi-magnify" size="22" color="#566A7F"/>
                        </div>
                    </v-card-text>
                    <div v-ripple @click="handleAddonClick(item)" v-for="item in filteredAddons" :key="item.id"
                        class="add-ons-card_ d-flex align-center justify-space-between border rounded pa-3 font-color mb-4 shadow">
                        <div class="d-flex align-center">
                            <v-icon class="mr-4" size="28">mdi-menu</v-icon>
                            <h3 class="capitalize-first product-name">{{ item.addon_name }}</h3>
                        </div>
                        <h2 class="product-name blue-font">${{ item.price }}</h2>
                    </div>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue';

const props = defineProps({
    currentView: { type: String, required: false },
    currentViewBack: { type: String },  // Determines the previous view to return to
    toggleSideBarBack: { type: Function },  // Function to toggle sidebar back
    currentBackState: { type: String },  // State to restore when going back
    handleAddonSelect: Function  // Function to handle add-on selection
})

const emit = defineEmits(['current-view-update']);

const loading = ref(true);
const searchTerm = ref('');
const allAddonsList = ref([]);

// Computed property for filtered addons list
const filteredAddons = computed(() => {
    if (searchTerm.value.length > 0) {
        let keyword = searchTerm.value.trim().toLowerCase();
        return allAddonsList.value.filter(({ addon_name }) =>
            addon_name.toLowerCase().includes(keyword)
        );
    } else {
        return allAddonsList.value;
    }
});

// Emits event to update the current view
const handleCurrentViewClick = (view) => {
    emit('current-view-update', view);
};

// Handles sidebar back button click
const handleSideBarBack = () => {
    if (props.toggleSideBarBack) {
        props.toggleSideBarBack(props.currentBackState);
    } else {
        handleCurrentViewClick('new-sale');
    }
};

// Handles add-on click and emits selection
const handleAddonClick = (item) => {
    props.handleAddonSelect(item);
    emit('current-view-update', 'new-sale');
};

// Fetches add-ons list on component mount
onMounted(async () => {
    const { getAddonsList } = useAddons();
    const res = await getAddonsList();
    loading.value = false;
    allAddonsList.value = res.data;
});
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.add-ons-card_:hover {
    background-color: #EEF3FF;
    cursor: pointer;
}
.search-container {
    border: 1px solid #566a7f;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #566a7f99;
    margin: 0.4rem 0 !important;
    padding-right: 1rem;
    border-radius: 20rem;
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
</style>