<template>
  <div class="main">
    <MobileHeader title="" fromPage="/setting/resource" blank=" " />
    <Header fromPage="Setting" title="Form" toPage="/setting" centerPage="/setting/form" subtitle="Add Form"
      :isSubmitting="isSubmitting" :crossIcon="false" :headerBtnContain="false" :notificationUser="true" />
    <RequestNewFormModal @current-view-update="currentViewHandle" />

    <div class="card-container">
      <div style="flex: 1 1 0%;">
        <div class="promocode">
          <v-card style="height: 100%">
            <div class="heading__box">
              <h2 class="add-form-heading">
                Hasselfree Form Design For Your Business
              </h2>
              <p class="add-form-SubHeading">
                We are creating a hassle-free form design for your business by focusing on simplicity, user-friendliness, and efficient data collection. A well-designed form can enhance the user experience and lead to higher completion rates. Our goal of hassle-free form design is to make the user's journey as smooth as possible. So you can focus on your work and we are designed forms for your business according to your requirments.
              </p>
            </div>

            <div class="table-container pt-4">
              <div class="table-inner summary-table-inner">
                <h3 class="works-txt">How It Works</h3>
                <div class="items__box">
                  <div class="item">
                    <div class="itemImg">
                      <img src="../../../../assets/images/form/one.png" />
                    </div>
                    <h4 class="item__text">You Send Form Request</h4>
                    <h5 class="item__SubText">
                      Send your form request with what sections you require.. e.g. Phone number, email
                    </h5>
                  </div>
                  <div v-html="IRArrow" />
                  <div class="item">
                    <div class="itemImg">
                      <img src="../../../../assets/images/form/two.png" />
                    </div>
                    <h4 class="item__text">Received Your Reqeust</h4>
                    <h5 class="item__SubText">
                      After received your request for new form, we review the client's request and any accompanying documentation.
                    </h5>
                  </div>
                  <div v-html="IRArrow" />
                  <div class="item">
                    <div class="itemImg">
                      <img src="../../../../assets/images/form/three.png" />
                    </div>
                    <h4 class="item__text">Design The Form Template</h4>
                    <h5 class="item__SubText">
                      Based on your requirements, we plan the structure of the form. Decide on the questions you need to ask, the order in which they should appear, and any sections or groupings that might be necessary.
                    </h5>
                  </div>
                  <div v-html="IRArrow" />
                  <div class="item">
                    <div class="itemImg">
                      <img src="../../../../assets/images/form/four.png" />
                    </div>
                    <h4 class="item__text">
                      Display Designed Form On Your Platform
                    </h4>
                    <h5 class="item__SubText">
                      Once we have designed the form, it will be displayed on your dashboard, website, or app for users to interact with.
                    </h5>
                  </div>
                  <div v-html="IRArrow" />
                  <div class="item">
                    <div class="itemImg">
                      <img src="../../../../assets/images/form/five.png" />
                    </div>
                    <h4 class="item__text">Ready To Use Form</h4>
                    <h5 class="item__SubText">
                      Once the form is received, you can use it for customer appointments.
                    </h5>
                  </div>
                </div>
                <div class="add-form-btn" @click="handleCurrentView('showNewForm')">
                  <a class="add-form-btn-text">Request New Form</a>
                </div>
              </div>
            </div>
          </v-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import Header from "@/components/reusable/header.vue";
import RequestNewFormModal from "@/components/form/RequestNewFormModal.vue";
import { IRArrow } from "~/assets/svg/svgs";
import { useCalendar } from "~/store/calendar";
export default {
  data() {
    return {
      calendarStore: useCalendar(),
      IRArrow: IRArrow,
    };
  },
  components: { MobileHeader, Header, RequestNewFormModal },
  methods: {
    handleCurrentView(params) {
      if (params === "showNewForm") {
        this.calendarStore.showNewForm = !this.calendarStore.showNewForm;
      }
      this.$emit("currentView", params);
    },
  },
};
</script>

<style scoped>
ul {
  list-style: none;
}

.table-inner {
  height: 62vh !important;
}

.summary-table-inner {
  border-top: 1px solid rgba(86, 106, 127, 0.6) !important;
}

.marginTop {
  margin-top: 1.56rem;
}

.MarginTop {
  margin-top: 1rem;
}

.working-table {
  padding-left: 0 !important;
}

.top-name {
  padding: 0 !important;
  padding-bottom: 1.5rem !important;
  border-top: none !important;
}

.middle-name {
  margin-top: 1.5rem !important;
  padding-bottom: 1.5rem !important;
}

.link-text {
  color: #1e75ff !important;
  font-weight: 400;
  text-decoration-line: underline !important;
  cursor: pointer;
}
</style>
<style scoped src="../../../client/client.css" />
<style scoped src="../../../new-appointment.css" />
<style scoped src="../../../appointment/appointment.css" />
<style scoped src="../../gallery/gallery.css" />
<style scoped src="../../../staff/staff.css" />
<style scoped src="../form.css" />
<style scoped src="../../../../assets/css/style.css" />
<style scoped src="../../promo-code/promo-code.css" />