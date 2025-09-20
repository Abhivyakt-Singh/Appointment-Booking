<template>
    <div v-if="currentView === 'staff-list'" class="side-bar-container staff-sidebar appointment-sidebar">
        <v-card>
            <div class="sidebar-header">
                <v-icon @click="handleBack()" icon="mdi-keyboard-backspace" size="24" color="#566A7F" />
                <p class="card-title-text">Select Staff</p>
                <p />
            </div>
            <div class="sidebar-card-content">
                <div class="sidebar-search-container mb-2">
                    <input placeholder="Search Staff by name..." type="search" v-model="searchTerm">
                    <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
                </div>
                <div v-if="loading">
                    <!-- Skeleton loaders while data is loading -->
                    <div v-for="item in Array.from({ length: 15 })" :key="item" class="skeleton mh1 skeleton-text skeleton-text__body" />
                </div>
                <div v-else class="sidebar-card-main pb-5">
                    <div v-ripple @click="handleCurrentViewClick(currentViewBack, item)"
                        v-for="item in filteredStaffData" :key="item.id"
                        class="client_list justify-space-between staff-container capitalize-first">
                        <div class="upper-sect">
                            <div class="d-flex align-center col-one">
                                <div class="staff-letter-container">
                                    <img v-if="item?.image" :src="item?.image" alt="" class="mr-4" />
                                    <h5 v-else class="staff-letter-">
                                        {{ getInitials(item?.name) }}
                                    </h5>
                                </div>
                                <h3>{{ item?.name }}</h3>
                            </div>
                            <v-icon>mdi-chevron-right</v-icon>
                        </div>
                        <!-- Availability status and service provision information -->
                        <div class="lower-sect" v-if="(!item.working && currentViewBack && currentView && currentView == 'staff-list' && (currentViewBack ==
                            'confirmed-appointment' || currentViewBack == 'new-appointment' || currentViewBack
                            == 'add-service')) || (!item.provideService && availabilityObject)">
                            <div class="availablity-container" v-if="!item.working && currentViewBack && currentView">
                                <p class="new-warn-status"><v-icon icon="mdi-information-outline" size="14"
                                        color="#d06a19"></v-icon> {{ currentView == 'staff-list' && (currentViewBack ==
                                            'confirmed-appointment' || currentViewBack == 'new-appointment' || currentViewBack
                                            == 'add-service') ? item.working ? '' : 'Not-Available' : '' }}</p>
                            </div>
                            <div class="arrow-container" v-if="!item.provideService && availabilityObject?.service?.service_id">
                                <p class="new-warn-status"><v-icon icon="mdi-information-outline" size="14"
                                        color="#d06a19"></v-icon>
                                    {{ currentView == 'staff-list' && (currentViewBack == 'confirmed-appointment' ||
                                        currentViewBack == 'new-appointment' || currentViewBack == 'add-service') ?
                                        (availabilityObject.service && !item.provideService)
                                            ? 'Not Providing this service' : '' : '' }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script>
import { useStaffStore } from '@/store/staff'
import { useServiceStore } from '~/store/service';
import { useLocationStore } from '~/store/location';
import { useAuthStore } from "~/store/auth";
import moment from 'moment';
const { getStaffByLocationIdAndAvailability, getLocationStaffs } = useStaff();

export default {
    setup() {
        const locationStore = useLocationStore();
        const vm = getCurrentInstance();
        // Watch for changes in locationId and fetch staff accordingly
        watch(() => locationStore.locationId, () => {
            vm.ctx.getStaffs();
        });
    },
    data() {
        return {
            staffData: ref([]),
            filteredStaffData: ref([]),
            loading: ref(false),
            store: useStaffStore(),
            serviceStore: useServiceStore(),
            authStore: useAuthStore(),
            locationStore: useLocationStore(),
            searchTerm: ref(''),
        }
    },
    props: {
        currentView: {
            type: String,
            required: false
        },
        currentViewBack: {
            type: String
        },
        context: {
            type: String,
        },
        fromView: {
            type: String,
        },
        handleStaffUpdate: {
            type: Function
        },
        availabilityObject: Object,
        removeSelf: {
            type: Boolean,
            default: false,
        },
    },
    watch: {
        // Filter staff data based on search term
        searchTerm(newTerm) {
            if (newTerm.length >= 0) {
                const keyword = newTerm.toLowerCase();
                this.filteredStaffData = this.staffData.filter(({ name }) =>
                    name.toLowerCase().includes(keyword)
                );
            } else {
                // Clear the filtered data if searchTerm is empty
                this.filteredStaffData = [];
            }
        }
    },
    methods: {
        handleBack() {
            this.$emit('current-view-update', this.currentViewBack);
        },
        handleStaffClick(data) { // Removed unused argument view
            if (this.context === 'quick-sale') {
                this.handleStaffUpdate(data);
            } else if (this.context === "calendar") {
                if (data) {
                    this.$emit('set-staff', data);
                }
            } else {
                if (data) {
                    this.store.staffData = data
                }
            }
            this.$emit('current-view-update', this.currentViewBack);
        },
        async handleCurrentViewClick(view, data) {
            if (this.context === 'quick-sale') {
                this.handleStaffUpdate(data);
            }
            else if (this.context == "calendar") {
                if (data) {
                    this.$emit('set-staff', data);
                }
            } else {
                if (data) {
                    this.store.staffData = data
                }
            }
            this.$emit('current-view-update', view);
        },
        async getStaffs() {
            this.loading = true
            if (this.context == "calendar") {
                console.log(this.availabilityObject)
                var obj = {
                    service_id: this.availabilityObject?.service ? this.availabilityObject?.service?.service_id : null,
                    location_id: this.locationStore.locationId ? this.locationStore.locationId : 1,
                    start_time: this.availabilityObject?.startTime ? this.availabilityObject.startTime : null,
                    end_time: this.availabilityObject?.endTime ? this.availabilityObject.endTime : null,
                    date: this.availabilityObject?.date ? moment(this.availabilityObject.date).format('YYYY-MM-DD') : null
                }
                const res = await getStaffByLocationIdAndAvailability(obj || {});
                let permissionOne = '';
                let permissionTwo = '';
                if (this.fromView == 'block-time') {
                    permissionOne = 'create_own_time_block';
                    permissionTwo = 'create_other_time_block';
                } else if (this.fromView == 'edit-appt') {
                    permissionOne = 'edit_own_appointment';
                    permissionTwo = 'edit_other_appointment';
                } else if (this.fromView == 'new-appt') {
                    permissionOne = 'create_own_appointment';
                    permissionTwo = 'create_other_appointment';
                }
                this.staffData = [];
                res.data.forEach(r => {
                    if (r.id == this.authStore.user.id && isPermissionGrantHandler(permissionOne)) {
                        this.staffData.push(r);
                        this.filteredStaffData.push(r);
                    }
                    if (r.id != this.authStore.user.id && isPermissionGrantHandler(permissionTwo)) {
                        this.staffData.push(r);
                        this.filteredStaffData.push(r);
                    }
                });
            } else {
                let { data } = await getLocationStaffs({
                    location_id: this.locationStore.locationId ? this.locationStore.locationId : 1
                });

                if (this.removeSelf) {
                    data = data.filter(staff => staff.id !== this.authStore.user.staff.id);
                }
                this.staffData = data;
                this.filteredStaffData = data;
            }
            this.loading = false
        },
        getInitials(name) {
            return name.split(' ').map(n => n[0]).join('');
        }
    },
    mounted() {
        this.getStaffs();
    }
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../pages/client/client.css" />
<style scoped>
.staff-container {
    box-shadow: 0px 1px 4px 0px #00000040;
    background-color: #fff;
    padding: .5rem 1rem;
    border-radius: .5rem;
    min-height: 5rem;
    cursor: pointer;
}
.upper-sect {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.lower-sect {
    display: flex;
    align-items: center;
    gap: 1rem;
}
.new-warn-status {
    background-color: #fff7db;
    color: #d06a19;
    font-size: .95rem !important;
    padding: .4rem 1rem;
    border-radius: 35px;
    letter-spacing: .4px;
    display: flex;
    align-items: center;
    gap: .5rem;
}
.pb-5 {
    padding-bottom: 5rem !important;
}
.client_list {
    display: flex !important;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem
}
.client_list:hover {
    background-color: #e9efff;
}
.col-one {
    width: 50%;
}
.availablity-container {
    flex: 1;
}
.arrow-container {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-end;
}
.arrow-container p {
    font-size: .8rem;
}
.staff-letter-container {
    width: 4rem;
    height: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 100rem;
    background-color: #002478;
    color: white !important;
    margin-right: 1rem;
}
.staff-letter-container img {
    width: 4rem;
    height: 4rem;
    margin: 0 !important;
}
.staff-letter- {
    font-size: 1.4rem;
}
.sidebar-search-container {
    margin: 0 1.5rem 1rem 1.5rem !important;
}
</style>
