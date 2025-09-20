<template>
    <!-- Main product selection sidebar container -->
    <div class="side-bar-container sale-sidebar package-sidebar" v-if="currentView === 'select-product'">
        <v-card style="height:100vh">
            <!-- Header section with navigation and title -->
            <div class="sidebar-header">
                <v-icon @click="handleSideBarBack" icon="mdi-keyboard-backspace mdi" size="24" color="#566A7F" />
                <p class="card-title-text">Select Products</p>
                <p />
            </div>

            <!-- Main content section -->
            <div class="sidebar-card-content">
                <!-- Loading skeleton state -->
                <div v-if="loading" class="mr-2 ml-2">
                    <div v-for="n in 10" :key="n" class="skeleton skeleton-text skeleton-text__body" />
                </div>

                <!-- Products list content -->
                <div v-else class="sidebar-card-main">
                    <!-- Search bar section -->
                    <v-card-text class="search-bar-container">
                        <div class="search-container">
                            <input placeholder="Search Products..." type="search" v-model="searchTerm" />
                            <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                        </div>
                    </v-card-text>

                    <!-- Product items list -->
                    <div v-for="item in product" 
                        v-ripple 
                        @click="handleCurrentView('new-sale', item)" 
                        class="d-flex align-center justify-space-between border rounded pa-3 font-color mb-4 shadow select-product-" 
                        :class="selectedProduct === item?.id && 'active-product-'"
                    >
                        <!-- Product details section -->
                        <div>
                            <h3 class="product-name">{{ item?.name }}</h3>
                            <div class="d-flex mt-2">
                                <p>{{ item.category.category_name }}</p>
                                <p>Brand: {{ item.brand }}</p>
                            </div>
                        </div>
                        <!-- Product price -->
                        <h2 class="product-name">${{ item.unit_price }}</h2>
                    </div>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script setup>
// Event emitter initialization
const emit = defineEmits(['current-view-update']);
const { getProductList } = useProduct();

const product = ref([]);  // Current filtered product list
const allProduct = ref([]);  // Complete product list
const selectedProduct = ref(0);  // Currently selected product
const loading = ref(true);  // Loading state tracker
const searchTerm = ref('');  // Search functionality state

const props = defineProps({
    currentView: { type: String, required: true },
    toggleSideBarBack: { type: Function },
    currentBackState: { type: String },
    handleSelectProduct: Function
});

// Handler for product selection and view navigation
const handleCurrentView = (params, selectProduct) => {
    if (selectProduct) {
        selectedProduct.value = selectProduct.id;
        props.handleSelectProduct(selectProduct);
    }
    emit('current-view-update', params);
}

// Back navigation handler
const handleSideBarBack = () => {
    if (props?.toggleSideBarBack) {
        props?.toggleSideBarBack(props?.currentBackState)
    } else {
        handleCurrentView('new-sale')
    }
}

// Initial data fetch
onBeforeMount(async () => {
    const { data } = await getProductList();
    loading.value = false
    product.value = data;
    allProduct.value = data
});

// Product search functionality
watch(() => searchTerm.value, () => {
    if (searchTerm.value.length > 0) {
        // Filter products based on search term
        let keyword = searchTerm.value.trim().toLowerCase();
        const filteredProduct = allProduct.value.filter(({ name, category, brand }) =>
            name.toLowerCase().startsWith(keyword) ||
            category.category_name.toLowerCase().startsWith(keyword) ||
            brand.toLowerCase().startsWith(keyword)
        );
        // Update product list with filtered results
        if (filteredProduct.length) {
            product.value = filteredProduct 
        } else {
            product.value = [];
        }
    } else {
        // Reset to full product list when search is empty
        product.value = allProduct.value
    }
})
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.select-product- {
    background-color: var(--card-background-color);
    box-shadow: var(--shadow);
    cursor: pointer;
}

.select-product-:hover {
    background-color: #EEF3FF;
}

.active-product- {
    border: .1rem solid var(--primary-color) !important;
    background-color: #EEF3FF;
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