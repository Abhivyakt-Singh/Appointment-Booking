<template>
    <v-form class="main">
        <Header fromPage="Setting" title="Payroll" subtitle="Edit Commission Profile" btnContained="Update"
            toPage="/setting" />
        <MobileHeader title="Edit Commission Profile" fromPage="/setting/payroll/commission-profile" blank=" " />
        <div class="card-container">
            <div class="card-main">
                <div class="content-container">
                    <div class="info-left none">
                        <h5>Promo Code</h5>
                    </div>
                    <v-card class="input-card">
                        <v-radio-group class="mb-4" inline>
                            <v-radio label="Commission by target" value="1" @click="show = false" :checked="checked" />
                            <v-radio label="Commission by item" value="2" @click="show = true" />
                        </v-radio-group>
                        <div class="selected-item mb-4 ml-4" v-if="show">
                            <h3 class="blue-font mb-4">Commission by item</h3>
                            <p class="font-color ">Profile Name: <strong>#123</strong></p>
                        </div>
                        <div class="selected-item mb-4 ml-4" v-if="!show">
                            <h3 class="blue-font mb-4">Commission by target</h3>
                            <p class="font-color">Profile Name: <strong>#123</strong></p>
                        </div>
                        <v-switch label="Include tax amount into incentive calculation" inset />
                    </v-card>
                </div>
                <div class="content-container" v-if="!show">
                    <div class="info-left">
                        <h5>Target Tier</h5>
                    </div>
                    <v-card class="input-card">
                        <v-switch label="Cascading commission" inset />
                        <v-card class="mt-4">
                            <div class="responsive">
                                <div class="d-flex align-center commision-list  list-head border-b">
                                    <div>From($)</div>
                                    <div>To($)</div>
                                    <div>Commission By</div>
                                    <div>Comm Value</div>
                                </div>
                                <div class="d-flex align-center commision-list">
                                    <div>
                                        <v-text-field type="number" class="details-input" density="comfortable"
                                            color="#002478" variant="outlined" />
                                    </div>
                                    <div>
                                        <v-text-field type="number" class="details-input" density="comfortable"
                                            color="#002478" variant="outlined" />
                                    </div>
                                    <div>
                                        <div class=" flex-grow-1 d-flex align-center commission">
                                            <p class="text-btn">{{ divContent }}</p>
                                            <v-text-field type="number" class="details-input" density="comfortable"
                                                color="#002478" variant="outlined" />
                                        </div>
                                    </div>
                                    <div>
                                        <div class="change-btn d-flex align-center">
                                            <p :class="{ 'active': !isActive }" @click="changeContent">%</p>
                                            <p :class="{ 'active': isActive }" @click="changeContent">$</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </v-card>
                        <v-card class="mt-4" v-for="(form, index) in forms" :key="index">
                            <div class="responsive">
                                <div class="d-flex align-center commision-list  list-head border-b">
                                    <div>From($)</div>
                                    <div>To($)</div>
                                    <div>Commission By</div>
                                    <div>Comm Value</div>
                                    <v-icon class="close-icon" size="22" color="#f00"
                                        @click="deleteForm(index)">mdi-close</v-icon>
                                </div>
                                <div class="d-flex align-center commision-list">
                                    <div>
                                        <v-text-field v-model="form.from" type="number" class="details-input"
                                            density="comfortable" color="#002478" variant="outlined" />
                                    </div>
                                    <div>
                                        <v-text-field v-model="form.to" type="number" class="details-input"
                                            density="comfortable" color="#002478" variant="outlined" />
                                    </div>
                                    <div>
                                        <div class=" flex-grow-1 d-flex align-center commission">
                                            <p class="text-btn">{{ divContent }}</p>
                                            <v-text-field type="number" v-model="form.commission" class="details-input"
                                                density="comfortable" color="#002478" variant="outlined" />
                                        </div>
                                    </div>
                                    <div>
                                        <div class="change-btn d-flex align-center">
                                            <p :class="{ 'active': !isActive }" @click="changeContent">%</p>
                                            <p :class="{ 'active': isActive }" @click="changeContent">$</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </v-card>
                        <div class="d-flex align-center justify-space-between mt-4">
                            <div class="blue-font font-weight-bold add-icon cursor-pointer" @click="addNewForm">
                                <v-icon>mdi-plus-circle-outline</v-icon> Add Commission
                            </div>
                            <v-btn class="save-btn">Submit</v-btn>
                        </div>
                    </v-card>
                </div>
                <div class="content-container" v-if="show">
                    <div class="info-left none">
                    </div>
                    <v-card class="input-card">
                        <v-table>
                            <thead>
                                <tr>
                                    <th class="text-left">
                                        <div class="select-width">
                                            <v-select class="details-input" density="comfortable" label="Services"
                                                :items="['Membership']" color="#002478" variant="outlined" />
                                        </div>
                                    </th>
                                    <th class="text-left">Price</th>
                                    <th class="text-left">
                                        <div class="d-flex align-center thead-flex">
                                            <div class="select-inner-width">
                                                <v-select class="details-input" density="comfortable" label="By"
                                                    :items="['By%', 'By$']" color="#002478" variant="outlined" />
                                            </div>
                                            <div>
                                                <v-text-field class="details-input" density="comfortable"
                                                    color="#002478" variant="outlined" />
                                            </div>
                                            <v-btn class="save-btn">Apply All</v-btn>
                                        </div>
                                    </th>
                                    <th class="text-left">Commission</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="item in items" :key="item.id">
                                    <td>{{ item.name }}</td>
                                    <td>{{ item.price }}</td>
                                    <td>
                                        <div class="d-flex align-center commission commission-width ma-auto">
                                            <p class="text-btn">%</p>
                                            <v-text-field type="number" class="details-input" density="comfortable"
                                                color="#002478" variant="outlined" />
                                        </div>
                                    </td>
                                    <td>{{ item.commission }}</td>
                                </tr>
                            </tbody>
                        </v-table>
                        <div class="text-right  mt-4">
                            <v-btn class="save-btn">Submit</v-btn>
                        </div>
                    </v-card>
                </div>
            </div>
        </div>
        <div class="Save hide-desktop">
            <v-btn class="btn-containined">Save</v-btn>
        </div>
        <StickyBottom />
    </v-form>
</template>

<script>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";

export default ({
    data() {
        return {
            forms: [],
            divContent: '%',
            isActive: false,
            show: false,
            items: [
                { id: 1, name: 'Knotless Box Braids', price: '$100', commission: '$10' },
                { id: 2, name: 'Chrochets', price: '$200', commission: '$20' },
            ]
        }
    },
    components: {
        Header,
        MobileHeader,
    },
    methods: {
        addNewForm() {
            this.forms.push({ to: '', from: '', commission: '' });
        },
        deleteForm(index) {
            this.forms.splice(index, 1);
        },
        changeContent() {
            this.isActive = !this.isActive;
            if (this.divContent === '%') {
                this.divContent = '$';
            } else {
                this.divContent = '%';
            }
        },
    }
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<sty scoped src="../../promo-code/add-promocode/add-promocode.css" />
<style scoped src="../add-commission-profile/add-commission-profile.css" />