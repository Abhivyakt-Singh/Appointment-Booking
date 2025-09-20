<template>
    <div class="bottom-nav-container-m_">
        <v-layout class="bottom-layaout">
            <v-bottom-navigation class="bottom-nav" v-model="value" color="transparent">
                <v-btn class="tab-container">
                    <NuxtLink to="/" class="col" v-if="isPermissionGrantHandler('appointment')">
                        <img class="tab-icon"
                            :src="checkPathActive('/') ? 'https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/calendarblue.png' : 'https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/calendargray.png'"
                            alt="">
                        <span :class="`tab-text ${checkPathActive('/') ? 'active' : ''}`">Calendar</span>
                    </NuxtLink>
                </v-btn>
                <v-btn class="tab-container">
                    <NuxtLink to="/quick-sale" class="col" v-if="isPermissionGrantHandler('quick-sale')">
                        <img class="tab-icon"
                            :src="checkPathActive('/quick-sale') ? 'https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/saleblue.png' : 'https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/salegray.png'"
                            alt="">
                        <span :class="`tab-text ${checkPathActive('/quick-sale') ? 'active' : ''}`">Quick-Sale</span>
                    </NuxtLink>
                </v-btn>
                <v-btn class="tab-container">
                    <NuxtLink to="/client" class="col" v-if="isPermissionGrantHandler('customer')">
                        <img class="tab-icon"
                            :src="checkPathActive('/client') ? 'https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/clientblue.png' : 'https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/clientgray.png'"
                            alt="">
                        <span :class="`tab-text ${checkPathActive('/client') ? 'active' : ''}`">Customers</span>
                    </NuxtLink>
                </v-btn>
                <v-btn class="tab-container">
                    <NuxtLink to="/setting" class="col">
                        <img class="tab-icon"
                            :src="checkPathActive('/setting') ? 'https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/setting1.png' : 'https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/setting.png'"
                            alt="">
                        <span :class="`tab-text ${checkPathActive('/setting') ? 'active' : ''}`">More</span>
                    </NuxtLink>
                </v-btn>
            </v-bottom-navigation>
        </v-layout>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 0
        };
    },
    methods: {
        checkPathActive(path) {
            if (path === this.$route.path) return true;
            else return false;
        }
    },
}
</script>


<style scoped>
.bottom-nav {
    box-shadow: 0px 1px 4px 0px #00000040;
    height: 4.6rem !important;
    background-color: rgba(255, 255, 255, 0.718);
    backdrop-filter: blur(4px);
}

:deep(.v-bottom-navigation .v-bottom-navigation__content > .v-btn) {
    flex: 1 !important;
    width: none;
    max-width: auto !important;
    min-width: auto !important;
}

.tab-container {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column
}

.bottom-nav-container-m_ {
    display: none;
}

.tab-icon {
    width: 1.8rem;
}

.col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.tab-text {
    color: #737373;
    font-size: .6;
    font-weight: 300;
    margin-top: .4rem;
}

.tab-text.active {
    color: var(--primary-color) !important;
    font-weight: 600;
    /* font-size: .9rem */
}

.tab-text.active::before {
    position: absolute;
    content: "";
    height: 4px;
    width: 50%;
    background-color: var(--primary-color);
    top: 0;
    left: 50%;
    transform: translate(-50%);
    border-radius: 35px
}

@media (max-width : 950px) {
    .bottom-nav-container-m_ {
        display: block;
    }

    .bottom-layaout {
        overflow: visible !important;
    }
}
</style>