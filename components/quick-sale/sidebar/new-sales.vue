<!-- New sale sidebar component (to create new sale) -->
<template>
    <template v-if="currentStateView == 'location'">
        <LocationSideBar @toggleSideBar="toggleSideBar" :locations="locations"
            @changeSelectedLocation="changeSelectedLocation" />
    </template>

    <template v-else-if="currentStateView == 'customer'">
        <ClientSideBar @current-view-update="toggleSideBar" :currentView="'client-list'" :currentViewBack="'new-sale'"
            context="quick-sale" :permission="isPermissionGrantHandler('add_customer')" />
    </template>

    <template v-else-if="currentStateView == 'services-list'">
        <ServiceSideBar :showTab="false" :currentView="'services-list'" @current-view-update="toggleSideBar"
            :currentViewBack="'new-sale'" context="quick-sale" :currentBackState="currentBackState"
            :toggleSideBarBack="toggleSideBarBack" :handleServiceSelect="handleServiceSelect" />
    </template>

    <template v-else-if="currentStateView == 'select-appointment'">
        <SelectAppointmentSideBar :currentBackState="currentBackState" :toggleSideBarBack="toggleSideBarBack"
            @current-view-update="toggleSideBar" :currentView="'select-appointment'"
            :handleAppointmentSelect="handleAppointmentSelect" :showLoc="false" />
    </template>

    <template v-else-if="currentStateView == 'addons'">
        <AddAdons :currentBackState="currentBackState" :toggleSideBarBack="toggleSideBarBack"
            @current-view-update="toggleSideBar" :currentView="'addons'" :handleAddonSelect="handelAddonSelect" />
        sidebar-header
    </template>

    <template v-else-if="currentStateView == 'select-product'">
        <SelectProduct :currentBackState="currentBackState" :toggleSideBarBack="toggleSideBarBack"
            @current-view-update="toggleSideBar" :currentView="'select-product'"
            :handleSelectProduct="handleSelectProduct" />
    </template>

    <template v-else-if="currentStateView == 'gift-card'">
        <GiftCard :currentBackState="currentBackState" :toggleSideBarBack="toggleSideBarBack"
            @current-view-update="toggleSideBar" :currentView="'gift-card'"
            :handleSelectGiftCard="handleSelectGiftCard" />
    </template>

    <template v-else-if="currentStateView == 'package'">
        <Package :currentBackState="currentBackState" :toggleSideBarBack="toggleSideBarBack"
            @current-view-update="toggleSideBar" :currentView="'package'" :handleSelectPackage="handleSelectPackage" />
    </template>

    <template v-else-if="currentStateView == 'membership'">
        <Membership :currentBackState="currentBackState" :toggleSideBarBack="toggleSideBarBack"
            @current-view-update="toggleSideBar" :currentView="'membership'"
            :handleSelectMembership="handleSelectMembership" />
    </template>

    <template v-else-if="currentStateView == 'edit-item'">
        <EditServiceItem @current-view-update="toggleSideBar" :currentView="'edit-item'" :item="editItemSelected"
            :removeItem="removeItem" :handleEditItem="handleEditItem" :currency="businessState?.currency" />
    </template>

    <template v-else-if="currentStateView == 'add-discount'">
        <AddDiscountSideBar @current-view-update="toggleSideBar" :currentView="'add-discount'"
            :handleUpdateDiscount="handleUpdateDiscount" :calculations="{ ...calculations, tips }" key="discount" />
    </template>

    <template v-else-if="currentStateView == 'add-tip'">
        <AddTipSideBar @current-view-update-back="toggleSideBar" @current-view-update="toggleSideBar"
            :itemsList="itemsList" :currentView="'add-tip'" :tips="tips" :handleUpdateTips="handleUpdateTips"
            :currency="businessState?.currency" />
    </template>

    <template v-else-if="currentStateView == 'payment'">
        <PaymentSideBar @current-view-update="toggleSideBar" :currentView="'payment'" :calculations="{
            ...calculations, tips
        }" key="payment" :createSale="createSale" :servicesIds="servicesIds" />
    </template>

    <template v-else-if="currentStateView == 'checkout-complete'">
        <UnifiedInvoice @current-view-update="handleCurrentView" :currentView="'checkout-complete'"
            :closeSidebar="closeSidebar" :saleId="saleId" />
    </template>

    <template v-else-if="currentStateView == 'add-new-client'">
        <AddNewClientSideBar @current-view-update="toggleSideBar" :currentView="'add-new-client'"
            :context="'quick-sale'" />
    </template>

    <template v-else-if="currentStateView == 'changeLocation'">
        <div class="side-bar-container sale-sidebar appointment-sidebar edit-item-sidebar">
            <v-card style="height:100vh">
                <div class="sidebar-card-content">
                    <div class="sidebar-card-main cancel-sale-container">
                        <div v-html="IConfirm" />
                        <div class="cancel-text-container_">
                            <h4>Are you sure you want to change location ? </h4>
                            <p>
                                If you change location items already added in cart will be removed!
                            </p>
                        </div>
                    </div>
                </div>
            </v-card>
            <div class="select-service-btn-container">
                <v-btn @click="() => { currentStateView = 'nulli' }" color="#002478" class="select-service-btn"
                    variant="outlined">
                    <p class="delete_text" style="color:rgb(0, 36, 120)">Cancel</p>
                </v-btn>
                <v-btn @click="discardLocation()" color="#002478" class="select-service-btn">
                    <p>Confirm</p>
                </v-btn>
            </div>
        </div>
    </template>

    <template v-else-if="currentStateView == 'DiscardSale'">
        <div class="side-bar-container sale-sidebar appointment-sidebar edit-item-sidebar">
            <v-card style="height:100vh">
                <div class="sidebar-card-content">
                    <div class="sidebar-card-main cancel-sale-container">
                        <div v-html="IConfirm" />
                        <div class="cancel-text-container_">
                            <h4>Cancel Sale ? </h4>
                            <p>
                                If you cancel this sale the transaction will not be processed
                            </p>
                        </div>
                    </div>
                </div>
            </v-card>
            <div class="select-service-btn-container">
                <v-btn @click="() => { currentStateView = 'null' }" color="#002478" class="select-service-btn"
                    variant="outlined">
                    <p class="delete_text" style="color:rgb(0, 36, 120)">Go Back</p>
                </v-btn>
                <v-btn @click="() => {
                    itemsList = [];
                    SelectedAppointment = null;
                    clientStore.quickSaleData = null;
                    avilablePackageMembership = [];
                    activeMembership = [];
                    tips = [];
                    calculations = {
                        subTotal: 0,
                        taxes: 0,
                        discount: 0,
                        discountType: 'Fixed',
                        discountAmt: 0,
                        deposite: 0,
                        total: 0
                    };
                    apptStore.action = '';
                    apptStore.apptDetails = null;
                    handleCurrentView();
                }" color="#002478" class="select-service-btn">
                    <p>Cancel Sale</p>
                </v-btn>
            </div>
        </div>
    </template>

    <template v-else-if="currentStateView == 'apply-membership'">
        <ApplyMembershipList @current-view-update="toggleSideBar" :currentView="'apply-membership'" type="0"
            :details="selectedDetails" :selectedService="selectedService" @apply="applyMembershipPackage" />
    </template>

    <template v-else-if="currentStateView == 'apply-package'">
        <ApplyMembershipList @current-view-update="toggleSideBar" :currentView="'apply-membership'" type="1"
            :details="selectedDetails" :selectedService="selectedService" @apply="applyMembershipPackage" />
    </template>

    <template v-else-if="currentView === 'new-sale'">
        <div class="side-bar-container sale-sidebar">
            <v-card class="sidebar-card">
                <!-- Header of the sidebar if currentState is checkout -->
                <div v-if="currentState === 'checkout'" class="sidebar-header checkout-header">
                    <!-- Button to close new-sale sidebar (this component) -->
                    <div>
                        <v-icon @click="clearSale()" icon="mdi-close" size="24" color="#566A7F" />
                    </div>
                    <div class="card-checkout">
                        <p class="card-title-text">Checkout</p>
                    </div>
                    <!-- Button to toggle location sidebar (to select location) -->
                    <div class="loc_">
                        <p class="blue_font capitalize-first font-res" v-if="selectedLocation && locations.length > 1"
                            @click="toggleSideBar('location')">
                            <v-icon>mdi-map-marker</v-icon> {{ truncateSentence(selectedLocation.name, 7) }}
                        </p>
                        <p v-if="locations.length == 1" />
                    </div>
                </div>
                <!-- Header of the sidebar if currentState is add-item -->
                <div v-if="currentState === 'add-item'" class="sidebar-header">
                    <!-- Button to switch to checkout state -->
                    <v-icon @click="handleStateView('checkout')" icon="mdi-close" size="24" color="#566A7F" />
                    <p class="card-title-text">Add Item</p>
                    <div />
                </div>

                <!-- Body of the sidebar when currentState is checkout -->
                <div v-if="currentState === 'checkout'" class="sidebar-card-content">
                    <!-- Loader if checkLoading (initial loading state while the component fetches necessary data like locations and business state) -->
                    <div v-if="checkLoading" class="skeleton skeleton-text skeleton-text__body client-selctor-loader" />

                    <!-- Button to toggle select_customer sidebar (to select client), if no client is selected -->
                    <div v-else-if="!clientStore.quickSaleData" class="sidebar-card-main mt-8 pb-8">
                        <div v-ripple class="select_customer" @click="toggleSideBar('customer')">
                            <v-icon size="30">mdi-account-multiple</v-icon>
                            <p>Select Customer Or leave empty for walk-in</p>
                            <v-icon size="30">mdi-plus-circle</v-icon>
                        </div>
                    </div>

                    <!-- Display selected client -->
                    <div v-else v-ripple
                        class="selected_customer select_customer d-flex align-center justify-space-between">
                        <!-- Client profile picture if exists (else its name's first capitalized letter). its name and email -->
                        <div class="d-flex align-center client-view- padd-res">
                            <img :src="clientStore?.quickSaleData?.image" class="img-sect" alt="" width="40" height="40"
                                style="resize:cover" v-if="clientStore?.quickSaleData?.image" />
                            <div v-else class="first-n-circle mr-3">{{
                                clientStore?.quickSaleData?.name.toUpperCase().at(0) }}</div>
                            <div>
                                <h3 class="capitalize-first select_client_name">{{ clientStore?.quickSaleData?.name }}
                                </h3>
                                <p class="select_client_name">{{ clientStore?.quickSaleData?.email }}</p>
                            </div>
                        </div>
                        <!-- Button to remove the selected client/customer -->
                        <v-icon size="20" @click="removeSelectedCustomer">mdi-close</v-icon>
                    </div>

                    <!-- Loader if checkLoading -->
                    <div class="middle-loader" v-if="checkLoading">
                        <div class="skeleton skeleton-text skeleton-text__body big-loader" />
                        <div class="label-loader">
                            <div class="skeleton skeleton-text skeleton-text__body small" />
                            <div class="skeleton skeleton-text skeleton-text__body small" style="width: 110px;" />
                        </div>
                        <div class="skeleton skeleton-text skeleton-text__body big-loader" style="height: 90px;" />
                        <div class="label-loader">
                            <div class="skeleton skeleton-text skeleton-text__body small"
                                style="width: 90px;height: 20px;" />
                            <div class="skeleton skeleton-text skeleton-text__body small" style="width: 125px;" />
                        </div>
                        <div class="label-loader">
                            <div class="skeleton skeleton-text skeleton-text__body small"
                                style="width: 120px;height: 20px;" />
                            <div class="skeleton skeleton-text skeleton-text__body small" style="width: 90px;" />
                        </div>
                        <div class="label-loader">
                            <div class="skeleton skeleton-text skeleton-text__body small"
                                style="width: 160px;height: 20px;" />
                            <div class="skeleton skeleton-text skeleton-text__body small" style="width: 50px;" />
                        </div>
                        <div class="label-loader">
                            <div class="skeleton skeleton-text skeleton-text__body small" style="width: 120px;" />
                            <div class="skeleton skeleton-text skeleton-text__body small" style="width: 80px;" />
                        </div>
                        <div class="card-loader">
                            <div class="skeleton skeleton-text skeleton-text__body border-card" />
                            <div class="skeleton skeleton-text skeleton-text__body border-card" />
                            <div class="skeleton skeleton-text skeleton-text__body border-card" />
                        </div>
                    </div>

                    <div class="container-card_" :class="clientStore?.quickSaleData && 'mt5'" v-else>
                        <!-- Display selected appointment if exists -->
                        <div v-if="SelectedAppointment">
                            <AppointmentCard :appointment="SelectedAppointment"
                                :handleAppointmentSelect="() => { return }" :handleAppointmentRemove="removeAppointment"
                                :showLoc="false" context="quick-sale" />
                        </div>

                        <!-- Display active memberships of the client if exists -->
                        <div v-if="activeMembership.length > 0" class="vip-card-main">
                            <VipCard v-for="mem in activeMembership" :membershipDetails="mem" type="0" />
                        </div>

                        <!-- Selected Appointment details -->
                        <template v-if="itemsList.length > 0">
                            <div class="item-amount-container">
                                <p>Item</p>
                                <p>Amount</p>
                            </div>
                            <div v-for="(item, index) in itemsList" class="service_list selected_service_list mt-1"
                                style="margin: 0px;">
                                <div class="flex justify-space-between">
                                    <div class="flex-grow-1">
                                        <div class="flex align-center">
                                            <div>
                                                <!-- Service name -->
                                                <h2 class="service-card-name capitalize-first">{{ item?.name }}</h2>
                                                <!-- Staff name with profile picture (if exists) -->
                                                <div class="align-center staff-container__" v-if="item.staff">
                                                    <img v-if="item?.staff?.image" :src="item?.staff?.image" alt=""
                                                        width="22" class="mr-3 rounded-circle" />
                                                    <p v-else class="staff-n">{{ item?.staff?.name.at() }}</p>
                                                    <h4 class="mr-1">Staff : </h4>
                                                    <p class="capitalize-first">{{ item?.staff?.name }}</p>
                                                </div>
                                                <!-- Apply for a package if packages are available for the respective service and no discount is applied -->
                                                <p v-if="getPackageById(item.type_id).length > 0 && !item.appliedDiscount"
                                                    class="apply_text" @click="toggleSideBar('apply-package', item)">
                                                    Apply a package ( {{ getPackageById(item.type_id).length }}
                                                    Available )
                                                </p>
                                                <!-- Apply for a membership if memberships are available for the respective service and no discount is applied -->
                                                <p v-if="getMemebershipById(item.type_id).length > 0 && !item.appliedDiscount"
                                                    class="apply_text" @click="toggleSideBar('apply-membership', item)">
                                                    Apply a membership ( {{ getMemebershipById(item.type_id).length }}
                                                    Available )
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="flex-grow-1">
                                        <div class="d-flex flex-column align-end justify-space-between height-100">
                                            <!-- If discount is applied on item, show its original price with strike-through, and the discounted price -->
                                            <template v-if="item.appliedDiscount">
                                                <div class="d-flex flex-row  justify-space-between">
                                                    <h2 class="service-card-name"
                                                        style="text-decoration-line: line-through; margin-right: 5px;">
                                                        {{ businessState?.currency }}{{
                                                            item?.originalAmount }}</h2>
                                                    <h2 class="service-card-name">{{ businessState?.currency }}{{
                                                        item.appliedDiscount.price }}</h2>
                                                </div>
                                            </template>

                                            <!-- If item's amount is not equal to its original amount, display the original amount with strike through and that item's amount beside it -->
                                            <template v-else-if="item?.amount != item?.originalAmount">
                                                <div class="d-flex flex-row  justify-space-between">
                                                    <h2 class="service-card-name"
                                                        style="text-decoration-line: line-through; margin-right: 5px;">
                                                        {{ businessState?.currency }}{{
                                                            item?.originalAmount }}</h2>
                                                    <h2 class="service-card-name">{{ businessState?.currency }}{{
                                                        item?.amount }}</h2>
                                                </div>
                                            </template>

                                            <!-- Display item's amount if none of the condition is true above -->
                                            <template v-else>
                                                <h2 class="service-card-name">{{ businessState?.currency }}{{
                                                    item?.amount
                                                    }}</h2>
                                            </template>
                                            <!-- Button to toggle edit-item sidebar visibility to edit the item's price, discount or staff -->
                                            <v-icon v-if="isPermissionGrantHandler('change_price_item')" size="22"
                                                class="pensil-icon"
                                                @click="toggleSideBar('edit-item', { ...item, index })">mdi-pencil</v-icon>
                                        </div>
                                    </div>
                                </div>
                                <!-- Remove membership/package UI (set item.appliedDiscount to null if click on Remove button) -->
                                <div class="remove-memberships ai-c  jc-sb" v-if="item.appliedDiscount">
                                    <div class="remove-memberships-text">
                                        <h2>{{ item.appliedDiscount.name }}</h2>
                                        <p @click="item.appliedDiscount = null">Remove {{ item.appliedDiscount.type == 0
                                            ? 'Membership' : 'Package' }}
                                        </p>
                                    </div>
                                    <div class="remove-memberships-text">
                                        <h2>-{{ businessState?.currency }}{{ item.appliedDiscount.price }}</h2>
                                    </div>
                                </div>
                            </div>

                            <!-- Cart pricing summary -->
                            <div class="cart-total_">
                                <!-- Subtotal -->
                                <div class="total-row_" style="border-bottom:none">
                                    <p>Subtotal</p>
                                    <h5>{{ businessState?.currency }}{{ calculations.subTotal }}</h5>
                                </div>
                                <!-- Taxes and fees -->
                                <div class="total-row_">
                                    <p>Taxes & Fees</p>
                                    <h5>{{ businessState?.currency }}{{ calculations.taxes }}</h5>
                                </div>
                                <!-- Discount -->
                                <div class="total-row_" v-if="calculations.discount !== 0">
                                    <p>
                                        <v-icon size="20" color="red"
                                            @click="handleUpdateDiscount(0, '')">mdi-delete</v-icon>
                                        Discount
                                    </p>
                                    <h5 v-if="calculations.discountType === 'Fixed'">{{ businessState?.currency }}{{
                                        calculations.discountAmt }}
                                    </h5>
                                    <h5 v-if="calculations.discountType !== 'Fixed'">{{ businessState?.currency }}{{
                                        calculations.discountAmt }} ({{
                                            calculations.discount }} %)</h5>
                                </div>
                                <!-- Deposited amount -->
                                <div class="total-row_">
                                    <p>Deposited Amount</p>
                                    <h5>{{ businessState?.currency }}{{ calculations.deposite }}</h5>
                                </div>
                                <!-- Tip -->
                                <div class="total-row_" style="border-bottom:none"
                                    v-for="(tip, index) in tips.filter(t => t.amount > 0)">
                                    <p>
                                        <v-icon size="20" color="red" @click="deleteTip(index)">mdi-delete</v-icon>
                                        Tip For {{ tip.staff.name }}
                                    </p>
                                    <h5>{{ businessState?.currency }}{{ tip.amount }}</h5>
                                </div>
                                <!-- Total -->
                                <div class="d-flex justify-space-between mt-1 mb-4 total_price">
                                    <h2 class="blue-font">Total</h2>
                                    <h2 class="blue-font">{{ businessState?.currency }}{{ calculations.total }}</h2>
                                </div>
                            </div>
                            <!-- Items options (Add Item, Add Discount, and Add Tip) to add item to cart -->
                            <div class="center__card_">
                                <div class="cart-container">
                                    <div @click="item.disabled ? handleStateView('add-item', item?.page, item) : ''"
                                        v-ripple v-for="item in add__"
                                        class="add_item_container d-flex align-center blue_font justify-center h-8"
                                        :class="!item.disabled && 'disabled'">
                                        <img v-if="item?.id === 1" src="../../../assets/images/appointment/add-item.svg"
                                            width="40" />
                                        <img v-if="item?.id === 2"
                                            src="../../../assets/images/appointment/add-discount.png" width="50" />
                                        <img v-if="item?.id === 3" src="../../../assets/images/appointment/add-tip.png"
                                            width="50" />
                                        <h3>{{ item?.name }}</h3>
                                    </div>
                                </div>
                            </div>
                        </template>

                        <div class="empty_cart" v-else>
                            <div class="text-center">
                                <!-- If no item is selected (cart is empty) then display a Cart Empty message -->
                                <div v-if="itemsList.length < 1">
                                    <img src="../../../assets/images/sidebar/quick-sale-shopping.png" alt="Cart"
                                        class="cart_img" style="height: 80px;object-fit: contain;margin-top: 7rem;">
                                    <h3 class="cart_title">Cart Is Empty</h3>
                                </div>
                                <p class="cart_p" v-if="itemsList.length < 1">Select items that you would like to add to
                                    the cart</p>

                                <!-- Items options (Add Service, Appointment, and Add Item) to add item to cart -->
                                <div class="center__card_">
                                    <div class="cart-container">
                                        <div v-if="itemsList.length < 1"
                                            @click="item.disabled ? handleStateView('add-item', item?.page, item) : ''"
                                            v-ripple v-for="item in add_"
                                            class="add_item_container d-flex align-center blue_font justify-center h-8"
                                            :class="!item.disabled && 'disabled'">
                                            <img v-if="item?.id === 1"
                                                src="../../../assets/images/appointment/add-service.svg" />
                                            <img v-if="item?.id === 2"
                                                src="../../../assets/images/appointment/appointment.svg" />
                                            <img v-if="item?.id === 3"
                                                src="../../../assets/images/appointment/add-item.svg" />
                                            <h3>{{ item?.name }}</h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Body of the sidebar when currentState is add-item -->
                <div v-if="currentState === 'add-item'">
                    <div class="center__card_">
                        <div class="cart-container">
                            <!-- All items options (Service, Appointment, Add-ons, Products, Cards, Packages, Memberships) to add item to cart -->
                            <div @click="item.disabled ? handleStateView('checkout', item?.page, item) : ''" v-ripple
                                v-for="item in select_"
                                class="add_item_container d-flex align-center blue_font justify-center"
                                :class="selectItem === item?.id && 'selected_item', !item.disabled && 'disabled'">
                                <div class="img_container_select_">
                                    <img v-if="item?.id === 1" src="../../../assets/images/item1.png" width="20" />
                                    <img v-if="item?.id === 2" src="../../../assets/images/item2.png" width="20" />
                                    <img v-if="item?.id === 3" src="../../../assets/images/item3.png" width="20" />
                                    <img v-if="item?.id === 4" src="../../../assets/images/item4.png" width="20" />
                                    <img v-if="item?.id === 5" src="../../../assets/images/item5.png" width="20" />
                                    <img v-if="item?.id === 6" src="../../../assets/images/item6.png" width="20" />
                                    <img v-if="item?.id === 7" src="../../../assets/images/item7.png" width="20" />
                                </div>
                                <h3 class="select_">{{ item?.name }}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </v-card>

            <!-- Checkout button to create sale if current state is checkout -->
            <div v-if="currentState === 'checkout'" class="select-service-btn-container d-flex justify-space-between">
                <!-- Price -->
                <div class="mr-4 total-container">
                    <h2 style="font-size:2rem">{{ businessState?.currency }}{{ calculations.total }}</h2>
                </div>
                <!-- Checkout button -->
                <div class="d-flex w-100  col-gap-2 buttons-container"
                    style="display: flex !important;justify-content: flex-end;">
                    <v-btn :disabled="!(itemsList.length > 0)" :class="!(itemsList.length > 0) && 'select-btn-disabled'"
                        color="#002478" @click="toggleSideBar('payment')" class="select-service-btn"
                        style="justify-self:flex-end; max-width: 165px;">
                        <p>Checkout</p>
                    </v-btn>
                </div>
            </div>
        </div>
    </template>
    <template v-else>
    </template>
</template>

<script>
import LocationSideBar from '@/components/quick-sale/sidebar/select-location.vue';
import AppointmentCard from "~/components/reusable/quick-sale/appointment-card.vue";
import ClientSideBar from '@/components/calendar/sidebar/client.vue';
import ServiceSideBar from '@/components/service/sidebar.vue';
import SelectAppointmentSideBar from '@/components/quick-sale/sidebar/select-appointment.vue';
import EditServiceItem from '@/components/quick-sale/sidebar/edit-item.vue';
import AddDiscountSideBar from '@/components/quick-sale/sidebar/add-discount.vue';
import AddTipSideBar from '@/components/quick-sale/sidebar/add-tip.vue';
import PaymentSideBar from '@/components/quick-sale/sidebar/payment.vue';
import AddAdons from '@/components/calendar/sidebar/add-addons.vue';
import SelectProduct from '@/components/quick-sale/sidebar/select-product.vue';
import GiftCard from '@/components/quick-sale/sidebar/gift-card.vue';
import Package from '@/components/quick-sale/sidebar/package.vue';
import Membership from '@/components/quick-sale/sidebar/membership.vue';
import CheckoutComplete from '@/components/quick-sale/sidebar/checkout-complete.vue';
import UnifiedInvoice from '@/components/quick-sale/sidebar/unified-invoice.vue';
import AddNewClientSideBar from '@/components/calendar/sidebar/add-new-client.vue';
import VipCard from "../../../components/quick-sale/sidebar/vip-card.vue";
import ApplyMembershipList from "../../../components/quick-sale/sidebar/apply-membership-list.vue";
import { IConfirm } from '~/assets/svg/svgs';
import moment from 'moment';
import { useServiceStore } from "@/store/service";
import { useClientStore } from "@/store/client";
import { useLocationStore } from "@/store/location";
import { useAuthStore } from "~/store/auth";
import { useToasterStore } from "@/store/toaster";
import { useAppintmentStore } from "@/store/appointment";

// const { getLocations } = useLocation();
const { createSale, checkMembershipPackage } = useQuickSale();
const { getAdvancePricingOption } = useService();
const { $toast } = useNuxtApp();

export default {
    data() {
        return {
            IConfirm: IConfirm,
            loading: false,
            checkLoading: true,
            drawerVisible: ref(false),
            selectItem: ref(1),
            businessState: {},
            currentState: ref('checkout'),
            currentBackState: ref('checkout'),
            store: useServiceStore(),
            clientStore: useClientStore(),
            enableLocation: ref(false),
            currentStateView: ref('null'),
            itemsList: ref([]),
            // locations: ref([]),
            selectedLocation: ref(null),
            authStore: useAuthStore(),
            apptStore: useAppintmentStore(),
            tempLocation: ref(null),
            tips: ref([]),
            select_: [
                {
                    id: 1,
                    name: 'Service',
                    page: 'services-list',
                    url: '../../../assets/images/item1.png',
                    disabled: isPermissionGrantHandler('sale_service'),
                    currentBackState: 'add-item'
                },
                {
                    id: 2,
                    name: 'Appointment',
                    url: '../../../assets/images/item2.png',
                    page: 'select-appointment',
                    disabled: isPermissionGrantHandler('checkout_self_appointment') || isPermissionGrantHandler('checkout_other_appointment'),
                    currentBackState: 'add-item'
                },
                {
                    id: 3,
                    name: 'Add-ons',
                    page: 'addons',
                    url: '../../../assets/images/item3.png',
                    disabled: isPermissionGrantHandler('sale_addon'),
                    currentBackState: 'add-item'
                },
                {
                    id: 4,
                    name: 'Products',
                    url: '../../../assets/images/item4.png',
                    page: 'select-product',
                    disabled: isPermissionGrantHandler('sale_product'),
                    currentBackState: 'add-item'
                },
                {
                    id: 5,
                    name: 'Cards',
                    url: '../../../assets/images/item5.png',
                    page: 'gift-card',
                    disabled: isPermissionGrantHandler('sale_gift_card'),
                    currentBackState: 'add-item'
                },
                {
                    id: 6,
                    name: 'Packages',
                    url: '../../../assets/images/item6.png',
                    page: 'package',
                    disabled: isPermissionGrantHandler('sale_package'),
                    currentBackState: 'add-item'
                },
                {
                    id: 7,
                    name: 'Membership',
                    url: '../../../assets/images/item7.png',
                    page: 'membership',
                    disabled: isPermissionGrantHandler('sale_memebership'),
                    currentBackState: 'add-item'
                }
            ],
            add_: [
                {
                    id: 1,
                    name: 'Add Service',
                    page: 'services-list',
                    disabled: isPermissionGrantHandler('sale_service'),
                },
                {
                    id: 2,
                    name: 'Appointment',
                    page: 'select-appointment',
                    disabled: isPermissionGrantHandler('checkout_self_appointment') || isPermissionGrantHandler('checkout_other_appointment'),
                },
                {
                    id: 3,
                    name: 'Add Item',
                    disabled: true,
                }
            ],
            add__: [
                {
                    id: 1,
                    name: 'Add Item',
                    disabled: true,
                },
                {
                    id: 2,
                    name: 'Add Discount',
                    page: 'add-discount',
                    disabled: isPermissionGrantHandler('assign_discount_service'),
                },
                {
                    id: 3,
                    name: 'Add Tip',
                    page: 'add-tip',
                    disabled: isPermissionGrantHandler('assign_tip_other') || isPermissionGrantHandler('assign_tip_self'),
                }
            ],
            calculations: ref({
                subTotal: 0,
                taxes: 0,
                discount: 0,
                discountType: 'Fixed',
                discountAmt: 0,
                deposite: 0,
                total: 0
            }),
            SelectedAppointment: ref(null),
            appointmentPayments: ref([]),
            editItemSelected: ref(null),
            toasterStore: useToasterStore(),
            activeMembership: ref([]),
            avilablePackageMembership: ref([]),
            selectedDetails: ref(null),
            selectedService: ref(null),
            locationStore: useLocationStore(),
            servicesIds: ref([]),
            saleId: ref(null)
        }
    },
    computed: {
        locations() {
            return this.locationStore.filteredLocations;
        },
    },
    methods: {
        // Controls sidebar state transitions and handles different item types in the sales process
        toggleSideBar(sidebar, item) {
            // Reset edit selection when sidebar is null
            if (sidebar == 'nulll') {
                this.editItemSelected = null
            } else if (sidebar == 'edit-item') {  // Handle edit item mode
                this.editItemSelected = item
            } else if (sidebar == 'payment') {  // Handle payment mode with customer validation
                let isCustomerRequired = false;
                // Check if any items require customer information
                this.itemsList.map((el) => {
                    if (el.type == 4 || el.type == 5 || el.type == 6) {
                        isCustomerRequired = true;
                    }
                });
                // Validate customer data presence when required
                if (!this.clientStore.quickSaleData && isCustomerRequired) {
                    this.toasterStore.error({ text: "Customer is required for package, gift card and membership items" });
                    return false;
                }
                // Validate customer email when required
                if (isCustomerRequired && this.clientStore.quickSaleData && this.clientStore.quickSaleData.email == '') {
                    this.toasterStore.error({ text: "Customer doesn't have email address" });
                    return false;
                }
            } else if (sidebar == 'apply-package') {  // Handle package application
                this.selectedDetails = this.getPackageById(item.type_id);
                item.appliedDiscountType = 1;
                this.selectedService = item;
            } else if (sidebar == 'apply-membership') {  // Handle membership application
                this.selectedDetails = this.getMemebershipById(item.type_id);
                item.appliedDiscountType = 0;
                this.selectedService = item;
            }
            // Update membership data if current view is customer
            if (this.currentStateView == 'customer') {
                setTimeout(() => {
                    this.getMembershipsByCustomer();
                }, 10);
            }
            // Update view states
            this.currentStateView = sidebar
            this.currentState = 'checkout';
        },
        // Navigates back to new-sale (currentStateView to new-sale and currentState to checkout) from other sidebars
        toggleSideBarBack(back = "checkout") {
            this.currentStateView = 'new-sale'
            this.currentState = back;
        },
        //Function to update selected Location
        changeSelectedLocation(location) {
            // Check if there are items in cart and location is different from current
            if (this.itemsList.length > 0 && location.id != this.selectedLocation.id) {
                // Set view to location change confirmation state
                this.currentStateView = 'changeLocation';
                this.tempLocation = location;
            } else {
                // Update location directly if cart is empty or same location
                this.selectedLocation = location;
                this.locationStore.locationId = location.id;
                this.currentStateView = 'null'
            }
        },
        // Handles location selection events from child components
        getSelectedLoctionEmit(data) {
            // Check if cart has items and location is different from current
            if (this.itemsList.length > 0 && data.id != this.selectedLocation.id) {
                // Set view to location change confirmation state
                this.currentStateView = 'changeLocation'
                this.tempLocation = data;
            } else {
                // Update location directly if cart is empty or same location
                this.selectedLocation = data;
                this.locationStore.locationId = data.id;
                this.currentStateView = 'null'
            }
        },
        // Handles location change confirmation and cart reset, Executes when user confirms location change during active sale
        discardLocation() {
            this.itemsList = [];
            this.SelectedAppointment = null;
            this.selectedLocation = this.tempLocation
            this.locationStore.locationId = this.tempLocation.id;
            this.currentStateView = 'null'
        },
        // Resets customer-related data and restores original pricing, Executes when removing a selected customer from the sale
        removeSelectedCustomer() {
            this.clientStore.quickSaleData = null;
            this.avilablePackageMembership = [];
            this.activeMembership = [];
            this.itemsList.forEach(e => {
                e.amount = e.originalAmount;
            });
        },
        // Manages state transitions and view updates in the sales interface
        handleStateView(...params) {
            const [state, page, item] = params;
            this.currentState = state;  // Update the current state
            // Update the current view if page parameter exists
            if (page) {
                this.currentStateView = page;
            }
            // Set the back state from item data if available
            this.currentBackState = item?.currentBackState
        },
        // Processes service selection and adds it to the cart with pricing details
        async handleServiceSelect(service) {
            // Prepare data for advanced pricing lookup
            var obj = {
                service_id: service.service_id,
                staff_id: this.authStore.user.id,
            }
            // Fetch advanced pricing options for the service
            var res = await getAdvancePricingOption(obj || {});
            if (res.data.length > 0) {
                service.price = res.data[0].price;
                service.duration = res.data[0].duration;
            }

            // Create cart item object with default values
            var obj = {
                type: 0,
                type_id: service.service_id,
                quantity: 1,
                discount: 0,
                amount: service.price,
                staff_id: 1,
                name: service.fullName,
                calculateTax: false,
                appointmentService: false,
                originalAmount: service.price,
                enableQty: false,
                discountId: null,
                appliedDiscountType: null,
                appliedDiscount: null,
            }

            // Set tax calculation based on service configuration
            if (service?.service?.charge_tax == 1) {
                obj.calculateTax = true;
            }

            // Add staff details to cart item
            obj.staff = {
                id: this.authStore.user.id,
                name: this.authStore.user.name
            }

            // Add item to cart and process related operations
            this.itemsList.push(obj);
            this.applyDefaultMembership(obj);
            this.gettingMemerbshipPackageDetails(service.service_id);
            this.addServiceIds(service.service_id);
        },
        // Processes appointment selection and adds associated services to cart
        handleAppointmentSelect(appointment) {
            // Clear existing appointment services from cart if any
            if (this.SelectedAppointment) {
                this.itemsList = this.itemsList.filter(el => el.appointmentService != true);
            }

            this.SelectedAppointment = appointment;  // Set current appointment

            // Process appointment services if available
            if (appointment?.appointment_services?.length > 0) {
                appointment.appointment_services.forEach(service => {
                    // Create cart item for each service
                    const obj = {
                        type: 0,
                        type_id: service.id,
                        quantity: 1,
                        discount: 0,
                        amount: service.price,
                        staff_id: service.staff.id,
                        name: service.service.name,
                        calculateTax: service?.service?.charge_tax === 1,
                        appointmentService: true,
                        originalAmount: service.price,
                        enableQty: false,
                        discountId: null,
                        appliedDiscountType: null,
                        appliedDiscount: null,
                        staff: {
                            id: service.staff.id,
                            name: service.staff.name
                        }
                    };

                    // Add service to cart and process related operations
                    this.itemsList.push(obj);
                    this.applyDefaultMembership(obj);
                    this.gettingMemerbshipPackageDetails(service.id);
                    this.addServiceIds(service.id);
                });
            }

            this.calculations.deposite = 0;  // Reset deposit amount

            // Process existing payments if any
            if (Array.isArray(appointment?.payments)) {
                appointment.payments.forEach(e => {
                    if (e.payment_type_id === 1 && e.status === 1) {
                        this.calculations.deposite += parseFloat(e.paid_amount);
                        this.appointmentPayments.push(e);
                    }
                });
            }

            // Set customer data
            this.clientStore.quickSaleData = appointment?.customer || null;
        },
        // Processes addon selection and adds it to the cart
        handelAddonSelect(item, qty = 1) {
            // Create cart item object for addon
            var obj = {
                type: 2,
                type_id: item.id,
                quantity: qty,
                discount: 0,
                amount: item.price,
                staff_id: 1,
                name: item.addon_name,
                calculateTax: false,
                appointmentService: false,
                originalAmount: item.price,
                enableQty: false,
                discountId: null
            }

            // Set tax calculation based on addon configuration
            if (item?.charge_service_tax == 1) {
                obj.calculateTax = true;
            }

            // Enable quantity modification if addon type is 0
            if (item.type == 0) {
                obj.enableQty = true;
            }

            // Add staff details to addon item
            obj.staff = {
                id: this.authStore.user.id,
                name: this.authStore.user.name
            }
            this.itemsList.push(obj);  // Add addon to cart
        },
        // Processes product selection and adds it to the cart
        handleSelectProduct(product) {
            if (product) {
                // Create cart item object for product
                var obj = {
                    type: 3,
                    type_id: product.id,
                    quantity: 1,
                    discount: 0,
                    amount: product.unit_price,
                    staff_id: 1,
                    name: product.name,
                    calculateTax: false,
                    appointmentService: false,
                    originalAmount: product.unit_price,
                    enableQty: true,
                    discountId: null,
                    appliedDiscountType: null,
                    appliedDiscount: null
                }

                // Set tax calculation based on product configuration
                if (product?.charge_tax == 1) {
                    obj.calculateTax = true;
                }

                // Add staff details to product item
                obj.staff = {
                    id: this.authStore.user.id,
                    name: this.authStore.user.name
                }

                // Add product to cart and apply any default memberships
                this.itemsList.push(obj);
                this.applyDefaultMembership(obj);
            }
        },
        // Processes gift card selection and adds it to the cart
        handleSelectGiftCard(giftCard) {
            if (giftCard) {
                // Create cart item object for gift card
                var obj = {
                    type: 4,
                    type_id: giftCard.id,
                    quantity: 1,
                    discount: 0,
                    amount: giftCard.price,
                    staff_id: 1,
                    name: giftCard.name,
                    calculateTax: false,
                    appointmentService: false,
                    originalAmount: giftCard.value,
                    enableQty: false,
                    discountId: null
                }

                // Set tax calculation based on gift card configuration
                if (giftCard?.charge_service_tax == 1) {
                    obj.calculateTax = true;
                }

                // Add staff details to gift card item
                obj.staff = {
                    id: this.authStore.user.id,
                    name: this.authStore.user.name
                }
                this.itemsList.push(obj);  // Add gift card to cart
            }
        },
        // Processes package selection and adds it to the cart
        handleSelectPackage(selectpackage) {
            if (selectpackage) {
                // Create cart item object for package
                var obj = {
                    type: 5,
                    type_id: selectpackage.id,
                    quantity: 1,
                    discount: 0,
                    amount: selectpackage.price,
                    staff_id: 1,
                    name: selectpackage.name,
                    calculateTax: false,
                    appointmentService: false,
                    originalAmount: selectpackage.value,
                    enableQty: false,  // Packages don't allow quantity modification
                    discountId: null
                }

                // Set tax calculation based on package configuration
                if (selectpackage?.tax == 1) {
                    obj.calculateTax = true;
                }

                // Add staff details to package item
                obj.staff = {
                    id: this.authStore.user.id,
                    name: this.authStore.user.name
                }

                // Add package to cart
                this.itemsList.push(obj);
            }
        },
        // Processes membership selection and adds it to the cart
        handleSelectMembership(membership) {
            // Create cart item object for membership
            if (membership) {
                var obj = {
                    type: 6,
                    type_id: membership.id,
                    quantity: 1,
                    discount: 0,
                    amount: membership.price,
                    staff_id: 1,
                    name: membership.name,
                    calculateTax: false,
                    appointmentService: false,
                    originalAmount: membership.value,
                    enableQty: false,  // Memberships don't allow quantity modification
                    discountId: null
                }

                // Set tax calculation based on membership configuration
                if (membership?.charce_service_tax == 1) {
                    obj.calculateTax = true;
                }

                // Add staff details to membership item
                obj.staff = {
                    id: this.authStore.user.id,
                    name: this.authStore.user.name
                }
                this.itemsList.push(obj);  // Add membership to cart
            }
        },
        // Removes an item from the cart and handles related cleanup
        removeItem(index) {
            let iem = this.itemsList[index];  // Get item reference before removal

            // If item is a service (type 0), handle service-specific cleanup
            if (iem.type == 0) {
                this.removeService(iem.type_id);
            }
            this.itemsList.splice(index, 1);  // Remove item from cart array
            this.currentStateView = 'nulll';  // Reset view state
        },
        // Updates item details in cart and refreshes pricing if needed
        async handleEditItem(item, index) {
            // Update item in cart with modified details
            this.itemsList[index] = item;

            // For services (type 0), fetch and update advanced pricing
            if (item.type == 0) {
                var obj = {
                    service_id: item.type_id,
                    staff_id: item.staff.id,
                }
                // Get updated pricing based on service and staff
                var res = await getAdvancePricingOption(obj || {});
                if (res.data.length > 0) {
                    item.price = res.data[0].price;
                    item.amount = res.data[0].price;
                    item.duration = res.data[0].duration;
                }
            }
            this.currentStateView = 'nulll';  // Reset view state after edit
        },
        // Updates discount values and recalculates total
        handleUpdateDiscount(val, type) {
            this.calculations.discount = val;
            this.calculations.discountType = type;
            this.calculateTotal();
        },
        // Updates tips amount in the sale
        handleUpdateTips(tips) {
            this.tips = tips;
        },
        // Removes a specific tip from the tips array
        deleteTip(index) {
            this.tips.splice(index, 1);
        },
        // Returns calculation properties for grouped items
        groupedCalculationProps() {
            return {
                subTotal: this.subTotal
            }
        },
        // Creates a new sale record with all associated data
        async createSale(data) {
            // Initialize sale object with base data
            var obj = {
                location_id: this.selectedLocation.id,
                customer_type: 1,
                date: moment().format('YYYY/MM/DD'),
                subtotal: this.calculations.subTotal,
                taxes: this.calculations.taxes,
                discount: this.calculations.discountAmt,
                tip: 0,
                total: this.calculations.total + this.calculations.deposite,
                payment_status: 1,
                items: [],
                tips: [],
                payments: [],
                used_credit: []
            }

            // Add customer details if available
            if (this.clientStore.quickSaleData) {
                obj.customer_type = 0,
                    obj.customer_id = this.clientStore.quickSaleData.id;
            }

            // Process all items in cart
            this.itemsList.map((el) => {
                obj.items.push({
                    type: el.type,
                    type_id: el.type_id,
                    quantity: el.quantity,
                    discount: 0,
                    amount: el.amount,
                    staff_id: el.staff_id
                });
                // Handle applied discounts/credits
                if (el.appliedDiscount) {
                    obj.used_credit.push({
                        qty: 1,
                        type_id: el.appliedDiscount.id,
                        description: 'Used',
                        service_id: el.type_id,
                        group_id: el.appliedDiscount.group_id,
                        credit_type: el.appliedDiscount.type
                    });
                }
            });

            // Add appointment if exists
            if (this.SelectedAppointment) {
                obj.items.push({
                    type: 1,
                    type_id: this.SelectedAppointment.id,
                    quantity: 1,
                    discount: 0,
                    amount: this.SelectedAppointment.amount,
                    staff_id: this.authStore.user.id
                })
            }

            // Process tips
            if (this.tips.length > 0) {
                this.tips.map(el => {
                    obj.tips.push({
                        staff_id: el.staff.id,
                        amount: el.amount
                    })
                })
            }

            // Process payments
            data.map(el => {
                if (el.method.id == 4) {
                    // Handle gift card payments
                    obj.payments.push({
                        payment_modes_id: el.method.id,
                        amount: el.amount,
                        giftcard_id: el.giftcard_id,
                        type: el.type
                    })
                } else {
                    // Handle standard payments
                    obj.payments.push({
                        payment_modes_id: el.method.id,
                        amount: el.amount
                    })
                }
            });

            // Add appointment payments if any
            this.appointmentPayments.forEach(e => {
                obj.payments.push({
                    payment_modes_id: 5,
                    amount: e.amount
                })
            });

            // Create sale and handle response
            this.loading = true;
            var res = await createSale(obj);
            if (res.status == true) {
                this.saleId = res.data.id;
                this.loading = false;
                this.currentStateView = 'checkout-complete'
                this.itemsList = [];
                this.SelectedAppointment = null;
                this.clientStore.quickSaleData = null;
                this.avilablePackageMembership = [];
                this.activeMembership = [];
                this.tips = [];
                this.calculations = {
                    subTotal: 0,
                    taxes: 0,
                    discount: 0,
                    discountType: 'Fixed',
                    discountAmt: 0,
                    deposite: 0,
                    total: 0
                };
            } else {
                this.loading = false;
                $toast.error("Something went wrong!");
            }
            return res;
        },
        // Handles view state changes in the sales process
        handleCurrentView(params) {
            this.currentStateView = 'nulle';
            if (params == 1) {
                this.$emit('current-view-update', 'quick-sale-update')
            } else {
                this.$emit('current-view-update', 'quick-sale')
            }
        },
        // Initiates sale discard process with confirmation check
        clearSale() {
            if (this.itemsList.length > 0 || this.SelectedAppointment || this.clientStore.quickSaleData) {
                this.currentStateView = 'DiscardSale';
            } else {
                this.handleCurrentView();
            }
        },
        // Performs complete cleanup of sale data and resets all values
        closeSidebar() {
            this.itemsList = [];
            this.SelectedAppointment = null;
            this.clientStore.quickSaleData = null;
            this.avilablePackageMembership = [];
            this.activeMembership = [];
            this.tips = [];
            this.calculations = {
                subTotal: 0,
                taxes: 0,
                discount: 0,
                discountType: 'Fixed',
                discountAmt: 0,
                deposite: 0,
                total: 0
            };
            this.avilablePackageMembership = [];
            this.activeMembership = [];
            this.apptStore.action = '';
            this.apptStore.apptDetails = null;
            this.handleCurrentView(1);
        },
        // Removes appointment and related services from the sale
        removeAppointment() {
            this.itemsList = this.itemsList.filter(el => el.appointmentService != true);
            this.SelectedAppointment = null;
        },
        // Calculates total sale amount including taxes, tips, and discounts, Handles both inclusive and exclusive tax calculations
        calculateTotal() {
            // Initialize calculation variables
            var subTotal = 0;
            var taxAmt = 0;
            var ServiceTaxPercentage = this.selectedLocation.service_tax;
            var ProductText = this.selectedLocation.product_tax;
            var TaxType = this.selectedLocation.tax_tyoe;
            var totalTip = 0;

            // Process items if cart is not empty
            if (this.itemsList.length > 0) {
                this.itemsList.map(el => {
                    // Calculate base amount considering discounts
                    let amount = el.amount;
                    if (el.appliedDiscount) {
                        amount = 0;
                    }

                    subTotal += parseFloat(amount * el.quantity);  // Add to subtotal

                    // Calculate taxes if applicable
                    if (el.calculateTax == true) {
                        if (el.type != 3) {
                            // Service tax calculation
                            if (TaxType == 1) {
                                // Exclusive tax
                                var amt = (ServiceTaxPercentage / 100) * (amount * el.quantity);
                                taxAmt += parseFloat(amt);
                            } else if (TaxType == 0) {
                                // Inclusive tax
                                let tAmount = (amount * el.quantity);
                                var amtExcludeTax = tAmount - ((ServiceTaxPercentage / 100) * tAmount)
                                var Tax = tAmount - amtExcludeTax;
                                taxAmt += Tax;
                                subTotal -= Tax;
                            }
                        } else if (el.type == 3) {
                            // Product tax calculation
                            if (TaxType == 1) {
                                // Exclusive tax
                                var amt = (ProductText / 100) * (amount * el.quantity);
                                taxAmt += parseFloat(amt);
                            } else if (TaxType == 0) {
                                // Inclusive tax
                                let tAmount = (amount * el.quantity);
                                var amtExcludeTax = tAmount - ((ProductText / 100) * tAmount)
                                var Tax = tAmount - amtExcludeTax;
                                taxAmt += Tax;
                                subTotal -= Tax;
                            }
                        }
                    }
                });

                // Calculate total tips
                this.tips.map(el => {
                    totalTip += parseFloat(el.amount)
                });
            }

            // Update calculation values
            this.calculations.subTotal = subTotal.toFixed(2);
            this.calculations.taxes = taxAmt.toFixed(2);
            this.calculations.total = (subTotal + taxAmt + totalTip);

            // Apply discounts
            var discountAmt = 0;
            if (this.calculations.discountType == 'Fixed') {
                discountAmt = this.calculations.discount;
            } else {
                var discountAmt = (this.calculations.discount / 100) * this.calculations.total;
            }

            // Update final totals
            this.calculations.discountAmt = discountAmt;
            this.calculations.total -= discountAmt;
            this.calculations.total -= parseFloat(this.calculations.deposite);
            this.calculations.total = this.calculations.total.toFixed(2);
        },
        // Fetches and processes customer memberships, Updates cart items with applicable membership benefits
        async getMembershipsByCustomer() {
            // Check if customer exists in quick sale
            if (this.clientStore.quickSaleData) {
                // Get customer email for membership lookup
                let customer_email = this.clientStore.quickSaleData.email;
                // Fetch membership data
                var res = await checkMembershipPackage({
                    customer_email: customer_email
                });
                if (res.status == true) {
                    let membershipsList = [];
                    this.activeMembership = [];

                    // Process membership data if exists
                    if (res.membership.length > 0) {
                        res.membership.forEach(mem => {
                            // Add membership details to active memberships
                            this.activeMembership.push({
                                id: mem.id,
                                memerbship_name: mem.memerbship_name,
                                next_billing: mem.next_billing,
                                product_discount: parseFloat(mem.product_discount),
                                service_discount: parseFloat(mem.service_discount),
                            });
                            membershipsList.push(mem.service_group);
                        });

                        // Apply membership benefits to cart items
                        this.itemsList.forEach(e => {
                            this.applyDefaultMembership(e);
                            if (e.type == 0) {
                                this.gettingMemerbshipPackageDetails(e.type_id);
                            }
                        });
                    }
                } else {
                    $toast.error("Something went wrong!");
                }
            }
        },
        // Fetches and processes membership package details for a specific service
        async gettingMemerbshipPackageDetails(service_id) {
            // Check if customer exists in quick sale
            if (this.clientStore.quickSaleData) {
                let customer_email = this.clientStore.quickSaleData.email;

                // Fetch membership package data
                var res = await checkMembershipPackage({
                    service_id: service_id,
                    customer_email: customer_email
                });

                if (res.status == true) {
                    let membershipsList = [];

                    // Process membership data if exists
                    if (res.membership.length > 0) {
                        res.membership.forEach(mem => {
                            membershipsList.push(mem);
                        });
                    }

                    // Store membership package details for the service
                    this.avilablePackageMembership.push({
                        service_id: service_id,
                        details: {
                            package: res.package_data,
                            membership: membershipsList
                        }
                    });
                } else {
                    $toast.error("Something went wrong!");
                }
            }
        },
        // Retrieves and filters package details based on a service ID
        getPackageById(id) {
            // Filter available packages based on the service ID
            let pack = this.avilablePackageMembership.filter(e => e.service_id == id);
            if (pack.length > 0) {
                let packages = [];
                // Iterate through each package in the first matching service
                pack[0].details.package.forEach(e => {
                    let count = 0;
                    // Check each service group in the package
                    e.service_group.forEach(f => {
                        // Increment counter if service has quantity greater than 0
                        if (f[0].qty > 0) {
                            count = count + 1;
                        }
                    });
                    // Only add packages that have at least one service with quantity
                    if (count > 0) {
                        packages.push(e);
                    }
                });
                return packages;
            } else {
                return [];
            }
        },
        // Retrieves and filters membership details based on a service ID
        getMemebershipById(id) {
            // Filter available memberships based on the service ID
            let memb = this.avilablePackageMembership.filter(e => e.service_id == id);
            if (memb.length > 0) {
                let memberships = [];
                // Iterate through each membership in the first matching service
                memb[0].details.membership.forEach(e => {
                    let count = 0;
                    // Check each service group in the membership
                    e.service_group.forEach(f => {
                        if (f[0].qty > 0) {
                            // Increment counter if service has quantity greater than 0
                            count = count + 1;
                        }
                    });
                    // Only add memberships that have at least one service with quantity
                    if (count > 0) {
                        memberships.push(e);
                    }
                });
                return memberships;
            } else {
                return [];
            }
        },
        // Applied default membership
        applyDefaultMembership(obj) {
            // Initialize discount variables for products and services
            let product_discount = 0;
            let service_discount = 0;

            // Iterate through all active memberships to find highest discount rates
            this.activeMembership.forEach(e => {
                // Update product discount if current membership has higher rate
                if (product_discount < e.product_discount) {
                    product_discount = e.product_discount;
                }
                // Update service discount if current membership has higher rate
                if (service_discount < e.service_discount) {
                    service_discount = e.service_discount;
                }
            });

            // Apply discounts based on item type
            // Type 0 represents services
            if (obj.type == 0 && service_discount != 0) {
                // Calculate and apply service discount
                obj.amount -= (obj.amount * service_discount) / 100;
            }
            // Type 3 represents products
            else if (obj.type == 3 && product_discount != 0) {
                // Calculate and apply product discount
                obj.amount -= (obj.amount * product_discount) / 100;
            }
        },
        // Applies membership package benefits to selected service
        applyMembershipPackage(data) {
            let type = this.selectedService.appliedDiscountType;
            if (type == 0) {
                // Apply membership discount
                this.selectedService.appliedDiscount = {
                    type: 0,
                    id: data.detail.id,
                    name: data.detail.memerbship_name,
                    group_id: data.item.id,
                    price: data.price
                };
            } else if (type == 1) {
                // Apply package discount
                this.selectedService.appliedDiscount = {
                    type: 1,
                    id: data.detail.id,
                    name: data.detail.package_name,
                    group_id: data.item.id,
                    price: data.price
                };
            }
        },
        // Tracks service IDs for membership processing
        addServiceIds(id) {
            const index = this.servicesIds.includes(id);
            if (!index) {
                this.servicesIds.push(id);
            }
        },
        // Removes service ID from tracking
        removeService(id) {
            const index = this.servicesIds.indexOf(id);
            if (index != -1) {
                this.servicesIds.splice(index, 1);
            }
        }
    },
    props: {
        currentView: { type: String, required: true },
    },
    components: {
        LocationSideBar,
        ClientSideBar,
        ServiceSideBar,
        SelectAppointmentSideBar,
        EditServiceItem,
        AddDiscountSideBar,
        AddTipSideBar,
        PaymentSideBar,
        AppointmentCard,
        SelectProduct,
        GiftCard,
        Package,
        Membership,
        AddAdons,
        CheckoutComplete,
        UnifiedInvoice,
        AddNewClientSideBar,
        VipCard,
        ApplyMembershipList
    },
    beforeMount() {
        (async () => {
            try {
                // Fetch and set business state
                const currency = localStorage.getItem("business");
                this.businessState = currency ? JSON.parse(currency) : {};

                // Fetch locations
                // const { data } = await getLocations();
                // this.locations = data.filter((loc) => loc.status > 0);

                this.loading = true;

                // Set selected location
                if (this.locationStore.locations.length > 0) {
                    this.selectedLocation = this.locations.find(l => l.id == this.locationStore.locationId) || this.locations[0];
                }

                // Check if action is 'checkout-appt'
                if (this.apptStore.action === 'checkout-appt') {
                    this.clientStore.quickSaleData = this.apptStore.apptDetails?.customer;

                    // Handle appointment selection
                    this.handleAppointmentSelect(this.apptStore.apptDetails);

                    // Check if addons exist and are an array before using forEach
                    if (Array.isArray(this.apptStore.apptDetails?.addons)) {
                        this.apptStore.apptDetails.addons.forEach(add => {
                            this.handelAddonSelect(add.detail, add.addon_qty);
                        });
                    }

                    // Clear appointment store data
                    // this.apptStore.action = '';
                    this.apptStore.apptDetails = null;

                    this.checkLoading = false;
                    this.loading = false;
                } else {
                    this.checkLoading = false;
                }
            } catch (error) {
                console.error('An error occurred during beforeMount execution:', error);
                this.loading = false;
                this.checkLoading = false;
            }
        })();
    },
    watch: {
        itemsList: {
            deep: true,
            handler(newValue, oldValue) {
                this.calculateTotal();
            }
        },
        tips: {
            deep: true,
            handler(newValue, oldValue) {
                // This will trigger when any property within itemsList changes.
                this.calculateTotal();
            }
        },
        locations: {
            deep: true,
            handler(newValue, oldValue) {
                // This will trigger when any property within itemsList changes.
                // this.calculateTotal();
                console.log(newValue);
                // Set selected location
                if (this.locations.length > 0) {
                    this.selectedLocation = this.locations.find(l => l.id == this.locationStore.locationId) || this.locations[0];
                }
            }
        }
    }
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.sidebar-card-content {
    overflow: scroll;
    height: 85vh;
}

.item-amount-container {
    justify-content: space-between;
    align-items: center;
    display: flex;
    padding: .5rem 0rem;
}

.item-amount-container p {
    color: #566A7F;
    font-size: 1.2rem;
}

.flex {
    display: flex;
}

.select-btn-disabled {
    opacity: .5;
}

.cart_icon {
    margin-top: 9rem;
}

.p-0 {
    padding: 0 !important;
}

.mt5 {
    margin-top: 7rem !important;
}

.sidebar-header {
    padding: 2rem;
}

.total-container {
    padding-right: 2rem;
}

.select-service-btn-container {
    flex-direction: row !important
}

.selected_item {
    border: .1rem solid #002478 !important;
}

.select_ {
    text-align: center;
}

.img_container_select_ {
    background: #002478;
    border-radius: 20rem;
    height: 4rem;
    width: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.cart-container {
    padding: 0 1rem !important;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    flex-wrap: wrap;
    column-gap: 2rem;
    row-gap: 1.5rem;
    margin-top: 1.5rem;
}

.cart_title {
    padding: 1rem 0;
    color: #566A7F;
    font-size: 1.8rem;
}

.cart_p {
    font-size: 1.2rem;
    color: #566A7F
}

.empty_cart {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 5rem;
}

.apply_text {
    color: #566A7F;
    font-size: 1.1rem;
    font-weight: 500;
    text-decoration-line: underline;
    cursor: pointer;
}

.add_item_container {
    border-radius: 0.71429rem;
    border: 1px solid #E2E2EA;
    background: #FFF;
    padding: 1rem 0;
    width: 10rem;
    height: 9rem;
    flex-direction: column;
    row-gap: .5rem;
    background: #fff;
    box-shadow: 0px 1px 4px 0px rgba(0, 0, 0, 0.05);
}

.add_item_container h3 {
    font-size: 1rem;
    text-align: center;
}

.disabled {
    background-color: #dee2e6 !important;
}

.service-card-name {
    font-size: 1.4rem;
    margin-bottom: .3rem;
    color: #444053
}

.pensil-icon {
    margin-top: 1rem;
}

.selected_customer {
    margin-top: -4rem !important;
}

.d-flex {
    padding: .5rem 1rem !important;
}

.cart-total_ {
    margin: 1rem 0;
    border-radius: .5rem;
    background-color: #fff;
}

.total-row_ {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    text-align: start;
    padding: 1rem 1.2rem;
    border-bottom: .1rem solid #DADADA;
}

.total-row_ p {
    color: #566A7F;
    font-size: 1.1rem;
}

.total-row_ h5 {
    font-size: 1.4rem;
    color: #002478;
}

.mT-7 {
    margin-top: 7rem;
}

.staff-container__ {
    display: flex;
    padding: .5rem 0;
    font-size: 1.2rem;
}

.staff-n {
    text-transform: uppercase;
    display: grid;
    place-items: center;
    margin-right: 1rem;
    height: 21px;
    width: 21px;
    border-radius: 50%;
    font-weight: 600;
    border: 1px solid #002478;
}

.center__card_ {
    margin-top: 1.5rem;
    display: flex;
    justify-content: center;
}

.checkout-header {
    display: grid !important;
    grid-template-columns: 2fr 2fr 2fr;
}

.loc_ {
    text-align: end;
}

.card-checkout {
    display: flex;
    justify-content: center;
}

.v-btn {
    letter-spacing: 0 !important;
}

.vip-card-main {
    margin: 1rem;
}

.add_item_container:hover {
    background-color: #e9efff;
}

.select-service-btn-container {
    flex-direction: row !important;
    column-gap: 1rem;
    align-items: center !important;
}

.select-service-btn {
    flex: 1;
}

.sidebar-card-content {
    height: 100%;
}

.cancel-sale-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.cancel-text-container_ h4 {
    color: #002478;
    font-size: 1.8rem;
    text-align: center;
    margin-top: 2rem;
}

.cancel-text-container_ p {
    color: #566A7F;
    font-size: 1.1rem;
    text-align: center;
    margin-top: .5rem;
}

.h-8 {
    height: 8rem;
}

.container-card_ {
    padding-bottom: 15rem;
    margin: 0 1rem;
    margin-top: 1.5rem;
}

.remove-memberships {
    display: flex !important;
}

.remove-memberships-text h2 {
    color: #002478;
    font-size: 1.3rem;
    font-weight: 700;
}

.remove-memberships-text p {
    color: #F00;
    font-size: 1rem;
    font-weight: 400;
    text-decoration-line: underline;
}

.select_client_name {
    color: var(--black-text-color);
}

.first-n-circle {
    height: 50px;
    width: 50px;
    border-radius: 50%;
    background-color: #002478;
    font-size: 1.6rem;
    font-weight: 600;
    display: grid;
    place-items: center;
    color: white;
}

.font-res {
    font-size: 1.3rem !important
}

@media (max-width:950px) {
    .service-card-name {
        font-size: 1.1rem;
    }

    .cart-container {
        column-gap: 1rem;
    }

    .add_item_container {
        border-radius: 0.71429rem;
        border: 1px solid #E2E2EA;
        background: #FFF;
        padding: 1rem 0;
        width: 8rem;
        flex-direction: column;
        row-gap: .5rem;
        background: #fff;
        box-shadow: 0px 1px 4px 0px rgba(0, 0, 0, 0.05);
    }

    .cart_icon {
        margin-top: 6rem;
    }

    .select_customer {
        font-size: var(--font-size-x-small);
    }
}

@media (max-width:600px) {
    .font-res {
        font-size: 1.1rem !important
    }
}

@media (max-width:600px) and (max-height:750px) {
    .cart_img {
        margin-top: 0px !important;
    }
}

.img-sect {
    margin-right: 1rem;
}

.padd-res {
    padding: .5rem 0rem !important
}
</style>
<style scoped>
.client-selctor-loader {
    height: 5.5rem;
    margin: 0 1rem;
    border-radius: 4px
}

.middle-loader {
    margin: .7rem 1rem 0 1rem;
    display: flex;
    flex-direction: column;
}

.label-loader {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.card-loader {
    display: flex;
    justify-content: center;
    gap: 1.2rem;
    margin-top: 1rem;
}

.border-card {
    width: 100px;
    height: 100px;
    border-radius: 5px
}

.label-loader .small {
    width: 80px;
    height: 24px;
}

.big-loader {
    height: 100px;
    width: 100%;
}
</style>