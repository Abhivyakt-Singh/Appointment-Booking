<template>
    <!-- Main membership selection sidebar container -->
    <div class="side-bar-container sale-sidebar package-sidebar" v-if="currentView === 'membership'">
        <v-card style="height:100vh">
            <!-- Header section with navigation and title -->
            <div class="sidebar-header">
                <v-icon @click="handleSideBarBack" icon="mdi-keyboard-backspace mdi" size="24" color="#566A7F" />
                <p class="card-title-text">Select Memberships</p>
                <p />
            </div>

            <!-- Main content section -->
            <div class="sidebar-card-content">
                <!-- Loading skeleton state -->
                <div v-if="loading" class="mr-2 ml-2">
                    <div v-for="n in 10" :key="n" class="skeleton skeleton-text skeleton-text__body" />
                </div>

                <!-- Memberships list content -->
                <div v-else class="sidebar-card-main">
                    <!-- Search bar section -->
                    <v-card-text class="search-bar-container">
                        <div class="search-container">
                            <input placeholder="Search Memberships..." type="search" v-model="searchTerm" />
                            <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                        </div>
                    </v-card-text>

                    <!-- Membership items list -->
                    <div class="membership-card d-flex align-center justify-space-between border rounded pa-3 font-color mb-4 shadow"
                        v-for="item in memberships" 
                        @click="handleCurrentView('new-sale', item)"
                    >
                        <!-- Membership details section -->
                        <div class="d-flex align-center">
                            <img src="~/assets/images/premium.png" alt="" width="28" class="mr-4" />
                            <h3 class="capitalize-first product-name">{{ item.name }}</h3>
                        </div>
                        <!-- Membership price -->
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
const { getMembershipListOptimized } = useMembership();

const memberships = ref([]);  // Current filtered memberships list
const allMemberships = ref([]);  // Complete memberships list
const searchTerm = ref('');  // Search input state
const loading = ref(true)  // Loading state tracker

const props = defineProps({
    currentView: { type: String, required: true },
    toggleSideBarBack: { type: Function },
    currentBackState: { type: String },
    handleSelectMembership: Function
});

// Back navigation handler
const handleSideBarBack = () => {
    if (props?.toggleSideBarBack) {
        props?.toggleSideBarBack(props?.currentBackState)
    } else {
        handleCurrentView(props?.currentViewBack || 'new-sale')
    }
}

// Membership selection and view navigation handler
const handleCurrentView = (params, membership) => {
    if (membership) {
        props.handleSelectMembership(membership);
    }
    emit('current-view-update', params);
}

// Initial data fetch
onBeforeMount(async () => {
    const { data } = await getMembershipListOptimized();
    loading.value = false
    memberships.value = data;
    allMemberships.value = data
});

// Membership search functionality
watch(() => searchTerm.value, () => {
    if (searchTerm.value.length > 0) {
        // Filter memberships based on search term
        let keyword = searchTerm.value.trim().toLowerCase();
        const filteredProduct = allMemberships.value.filter(({ name }) =>
            name.toLowerCase().includes(keyword)
        );
        if (filteredProduct.length) {
            memberships.value = filteredProduct
        } else {
            memberships.value = [];
        }
    } else {
        // Reset to full memberships list when search is empty
        memberships.value = allMemberships.value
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
    width: 100%;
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
<style scope>
.membership-card:hover {
    background-color: #EEF3FF;
    cursor: pointer;
}
</style>