<!-- Select Component -->
<!-- Reusable selection component for staff and location picking with customizable display -->
<template>
    <div @click="getSelect" class="select-container" :style="style">
        <!-- Label Section -->
        <div class="label">{{ labelName || "Staff" }}</div>

        <!-- Image/Avatar Section -->
        <div v-if="hasImage">
            <!-- Display image if URL provided -->
            <img v-if="url" :src="url" alt="" class="select-image-" width="30" />
            <!-- Display first letter avatar if name exists but no image -->
            <div v-else-if="name" class="capitalize-contianer">
                <h5>{{ name?.[0]?.toUpperCase() }}</h5>
            </div>
        </div>

        <!-- Selection Content Section -->
        <div class="select-name-icon-">
            <!-- Name and Sub-name Display -->
            <div class="select-name-container">
                <p class="capitalize-first">{{ name || placeholder }}</p>
                <p>{{ subName }}</p>
            </div>
            <!-- Dropdown Icon -->
            <v-icon size="22" color="#566a7f">mdi-menu-down</v-icon>
        </div>
    </div>
</template>

<script>
import UserIcon from '@/assets/svg/user.vue';

export default {
    props: {
        labelName: String,  // Custom label text
        placeholder: String,  // Placeholder text when no selection
        name: { type: String, required: true },  // Display name
        subName: { type: String, default: '' },  // Secondary text display
        url: { type: String },  // Image URL for avatar
        hasImage: { type: Boolean, default: true },  // Controls image/avatar visibility
        style: { type: Object },  // Custom styling options
    },
    components: {
        UserIcon
    },
    methods: {
        // Emit selection event to parent
        getSelect(params) {
            this.$emit('get-select', params);
        },
    }
};
</script>

<style scoped>
.capitalize-contianer {
    width: 3rem;
    height: 3rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 100rem;
    background-color: #002478;
    color: white;
    margin-left: 1rem;
}

.capitalize-contianer h5 {
    font-size: 1.6rem;
}

.select-container {
    margin-bottom: 1.5rem;
    border: 1px solid #ababab;
    height: 5.6rem;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: all 300ms ease;
    border-radius: 4px;
    flex: 1;
    cursor: pointer;
    position: relative;
}

.select-container .label {
    position: absolute;
    top: -10px;
    left: 12px;
    font-size: 1.2rem;
    background: #fff;
    padding: 0 6px;
    color: #9794a4;
}

.select-container:hover {
    border: 0.5px solid #000 !important;
}

.select-container img {
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 5rem;
    margin-left: 1rem
}

.select-name-icon- {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: space-between;
    padding-right: 1.25rem;
}

.select-name-container {
    margin-left: .4rem;
}

.select-name-icon- p {
    font-size: 1.2rem;
    font-weight: 400;
    color: #444053;
    margin-left: 1rem;
}

.select-name-icon- p+p {
    margin-top: -.2rem;
    font-size: 1.2rem;
}

@media (max-width:950px) {
    .select-container .label {
        top: -12px;
    }

    .select-container img {
        height: 3rem;
        width: 3rem;
    }
}
</style>