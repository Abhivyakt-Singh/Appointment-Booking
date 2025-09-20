<template>
    <!-- Main package selection sidebar container -->
    <div class="side-bar-container sale-sidebar package-sidebar" v-if="currentView === 'package'">
        <v-card style="height:100vh">
            <!-- Header section with navigation and title -->
            <div class="sidebar-header">
                <v-icon @click="handleSideBarBack" icon="mdi-keyboard-backspace mdi" size="24" color="#566A7F" />
                <p class="card-title-text">Select Package</p>
                <p />
            </div>

            <!-- Main content section -->
            <div class="sidebar-card-content">
                <!-- Loading skeleton state -->
                <div v-if="loading" class="mr-2 ml-2">
                    <div v-for="n in 10" :key="n" class="skeleton skeleton-text skeleton-text__body" />
                </div>

                <!-- Packages list content -->
                <div v-else class="sidebar-card-main">
                    <!-- Search bar section -->
                    <v-card-text class="search-bar-container">
                        <div class="search-container">
                            <input placeholder="Search Packages..." type="search" v-model="searchTerm" />
                            <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                        </div>
                    </v-card-text>

                    <!-- Package items list -->
                    <div @click="handleCurrentView('new-sale', item)" 
                        v-for="item in packages"
                        class="package-card d-flex align-center justify-space-between border rounded pa-3 font-color mb-4 shadow">
                        <!-- Package details section -->
                        <div class="d-flex align-center">
                            <img src="~/assets/images/package.png" alt="" width="28" class="mr-4" />
                            <h3 class="capitalize-first product-name">{{ item.name }}</h3>
                        </div>
                        <!-- Package price -->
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
const { getPackageListOptimized } = usePackage();

const packages = ref([]);  // Current filtered packages list
const allPackages = ref([]);  // Complete packages list
const searchTerm = ref('');  // Search input state
const loading = ref(true);  // Loading state tracker

const props = defineProps({
    currentView: { type: String, required: true },
    toggleSideBarBack: { type: Function },
    currentBackState: { type: String },
    handleSelectPackage: Function
});

// Back navigation handler
const handleSideBarBack = () => {
    if (props?.toggleSideBarBack) {
        props?.toggleSideBarBack(props?.currentBackState)
    } else {
        handleCurrentView(props?.currentViewBack || 'new-sale')
    }
}

// Package selection and view navigation handler
const handleCurrentView = (params, selectpackage) => {
    if (selectpackage) {
        props.handleSelectPackage(selectpackage);
    }
    emit('current-view-update', params);
}

// Initial data fetch
onBeforeMount(async () => {
    const { data } = await getPackageListOptimized();
    loading.value = false
    packages.value = data;
    allPackages.value = data;
});

// Package search functionality
watch(() => searchTerm.value, () => {
    if (searchTerm.value.length > 0) {
        // Filter packages based on search term
        let keyword = searchTerm.value.trim().toLowerCase();
        const filteredProduct = allPackages.value.filter(({ name }) =>
            name.toLowerCase().includes(keyword)
        );
        if (filteredProduct.length) {
            packages.value = filteredProduct
        } else {
            packages.value = [];
        }
    } else {
        // Reset to full packages list when search is empty
        packages.value = allPackages.value
    }
})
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
    justify-content: center;
    align-items: center;
}
</style>