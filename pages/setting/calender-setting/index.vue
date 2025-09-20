<template>
  <div v-if="isLoading">
    <div class="loader-container">
      <v-progress-circular color="#002478" indeterminate />
    </div>
  </div>
  <v-form v-else class="main" @submit.prevent="saveSettings">
    <Header fromPage="Setting" title="Business Settings" subtitle="Calender Setting" btnContainedType="sumbit"
      btnContained="Save" centerPage="/setting/business-setting" toPage="/setting/business-setting/" :crossIcon="true" :headerBtnContain="true"/>
    <MobileHeader title="Calender Settings" fromPage="/setting/business-setting" blank=" " />
    <div class="card-container">
      <div class="card-main">
        <div class="content-container">
          <div class="info-left">
            <h5 class="none">Calendar Settings</h5>
            <p>Choose the time zone and format which suit your business. Daylight savings changes will automatically apply based on your selected time zone</p>
          </div>
          <v-card class="input-card">
            <div class="input-container mtInput">
              <div class="switch-main">
                <div class="switch-container">
                  <v-select class="select-input calender-label" density="comfortable" label="Time Zone" color="#002478"
                    :items="timezones" variant="outlined" v-model="selectedTimezone" />
                  <v-select class="select-input calender-label" density="comfortable" label="Time Format" color="#002478"
                    :items="['12 Hours', '24 Hours']" variant="outlined" v-model="selectedTimeFormat" />
                </div>
                <div class="switch-container">
                  <v-select class="select-input calender-label" density="comfortable" label="Default View" color="#002478"
                    :items="['Day', 'ThreeDay', 'Week', 'List']" variant="outlined"
                    v-model="selectedDefaultView" />
                  <v-select class="select-input calender-label" density="comfortable" label="Appointment Card Color"
                    color="#002478" :items="['Service', 'Staff']" variant="outlined"
                    v-model="selectedAppointmentCardColor" />
                </div>
                <div class="switch-container pb-10">
                  <h3 class="me-6 calender-hour-tittle">Visible Hour :</h3>
                  <div class="hour">
                    <v-select class="select-input time calender-label" density="comfortable" label="Start Time"
                      color="#002478" :items="time" variant="outlined" v-model="visibleStartTime" />
                    <v-select class="select-input time calender-label" density="comfortable" label="End Time"
                      color="#002478" :items="time" variant="outlined" v-model="visibleEndTime"
                      :error="errors.InvalidEndTime" />
                  </div>
                </div>
              </div>
            </div>
          </v-card>
          <div class="Save">
            <v-btn class="btn-containined" @click="saveSettings()">
              <span class="btn-containined">Save</span>
            </v-btn>
          </div>
        </div>
      </div>
    </div>
    <StickyBottom />
    <ToastModal />
  </v-form>
</template>

<script>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import moment from "moment";
import { useToasterStore } from "@/store/toaster";

definePageMeta({ layout: false });
useHead({ title: "Setting/Calender Setting" });

const { $toast } = useNuxtApp();

export default {
  data() {
    return {
      time: [
        "12:00 AM", "12:30 AM", "01:00 AM", "01:30 AM", "02:00 AM", "02:30 AM", "03:00 AM", "03:30 AM", "04:00 AM", "04:30 AM",
        "05:00 AM", "05:30 AM", "06:00 AM", "06:30 AM", "07:00 AM", "07:30 AM", "08:00 AM", "08:30 AM", "09:00 AM", "09:30 AM",
        "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
        "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM",
        "08:00 PM", "08:30 PM", "09:00 PM", "09:30 PM", "10:00 PM", "10:30 PM", "11:00 PM", "11:30 PM"
      ],
      timezones: [
        "Europe/Andorra",
        "Asia/Dubai",
        "Asia/Kabul",
        "Europe/Tirane",
        "Asia/Yerevan",
        "Antarctica/Casey",
        "Antarctica/Davis",
        "Antarctica/DumontDUrville",
        "Antarctica/Mawson",
        "Antarctica/Palmer",
        "Antarctica/Rothera",
        "Antarctica/Syowa",
        "Antarctica/Troll",
        "Antarctica/Vostok",
        "America/Argentina/Buenos_Aires",
        "America/Argentina/Cordoba",
        "America/Argentina/Salta",
        "America/Argentina/Jujuy",
        "America/Argentina/Tucuman",
        "America/Argentina/Catamarca",
        "America/Argentina/La_Rioja",
        "America/Argentina/San_Juan",
        "America/Argentina/Mendoza",
        "America/Argentina/San_Luis",
        "America/Argentina/Rio_Gallegos",
        "America/Argentina/Ushuaia",
        "Pacific/Pago_Pago",
        "Europe/Vienna",
        "Australia/Lord_Howe",
        "Antarctica/Macquarie",
        "Australia/Hobart",
        "Australia/Currie",
        "Australia/Melbourne",
        "Australia/Sydney",
        "Australia/Broken_Hill",
        "Australia/Brisbane",
        "Australia/Lindeman",
        "Australia/Adelaide",
        "Australia/Darwin",
        "Australia/Perth",
        "Australia/Eucla",
        "Asia/Baku",
        "America/Barbados",
        "Asia/Dhaka",
        "Europe/Brussels",
        "Europe/Sofia",
        "Atlantic/Bermuda",
        "Asia/Brunei",
        "America/La_Paz",
        "America/Noronha",
        "America/Belem",
        "America/Fortaleza",
        "America/Recife",
        "America/Araguaina",
        "America/Maceio",
        "America/Bahia",
        "America/Sao_Paulo",
        "America/Campo_Grande",
        "America/Cuiaba",
        "America/Santarem",
        "America/Porto_Velho",
        "America/Boa_Vista",
        "America/Manaus",
        "America/Eirunepe",
        "America/Rio_Branco",
        "America/Nassau",
        "Asia/Thimphu",
        "Europe/Minsk",
        "America/Belize",
        "America/St_Johns",
        "America/Halifax",
        "America/Glace_Bay",
        "America/Moncton",
        "America/Goose_Bay",
        "America/Blanc-Sablon",
        "America/Toronto",
        "America/Nipigon",
        "America/Thunder_Bay",
        "America/Iqaluit",
        "America/Pangnirtung",
        "America/Atikokan",
        "America/Winnipeg",
        "America/Rainy_River",
        "America/Resolute",
        "America/Rankin_Inlet",
        "America/Regina",
        "America/Swift_Current",
        "America/Edmonton",
        "America/Cambridge_Bay",
        "America/Yellowknife",
        "America/Inuvik",
        "America/Creston",
        "America/Dawson_Creek",
        "America/Fort_Nelson",
        "America/Vancouver",
        "America/Whitehorse",
        "America/Dawson",
        "Indian/Cocos",
        "Europe/Zurich",
        "Africa/Abidjan",
        "Pacific/Rarotonga",
        "America/Santiago",
        "America/Punta_Arenas",
        "Pacific/Easter",
        "Asia/Shanghai",
        "Asia/Urumqi",
        "America/Bogota",
        "America/Costa_Rica",
        "America/Havana",
        "Atlantic/Cape_Verde",
        "America/Curacao",
        "Indian/Christmas",
        "Asia/Nicosia",
        "Asia/Famagusta",
        "Europe/Prague",
        "Europe/Berlin",
        "Europe/Copenhagen",
        "America/Santo_Domingo",
        "Africa/Algiers",
        "America/Guayaquil",
        "Pacific/Galapagos",
        "Europe/Tallinn",
        "Africa/Cairo",
        "Africa/El_Aaiun",
        "Europe/Madrid",
        "Africa/Ceuta",
        "Atlantic/Canary",
        "Europe/Helsinki",
        "Pacific/Fiji",
        "Atlantic/Stanley",
        "Pacific/Chuuk",
        "Pacific/Pohnpei",
        "Pacific/Kosrae",
        "Atlantic/Faroe",
        "Europe/Paris",
        "Europe/London",
        "Asia/Tbilisi",
        "America/Cayenne",
        "Africa/Accra",
        "Europe/Gibraltar",
        "America/Godthab",
        "America/Danmarkshavn",
        "America/Scoresbysund",
        "America/Thule",
        "Europe/Athens",
        "Atlantic/South_Georgia",
        "America/Guatemala",
        "Pacific/Guam",
        "Africa/Bissau",
        "America/Guyana",
        "Asia/Hong_Kong",
        "America/Tegucigalpa",
        "America/Port-au-Prince",
        "Europe/Budapest",
        "Asia/Jakarta",
        "Asia/Pontianak",
        "Asia/Makassar",
        "Asia/Jayapura",
        "Europe/Dublin",
        "Asia/Jerusalem",
        "Asia/Kolkata",
        "Indian/Chagos",
        "Asia/Baghdad",
        "Asia/Tehran",
        "Atlantic/Reykjavik",
        "Europe/Rome",
        "America/Jamaica",
        "Asia/Amman",
        "Asia/Tokyo",
        "Africa/Nairobi",
        "Asia/Bishkek",
        "Pacific/Tarawa",
        "Pacific/Enderbury",
        "Pacific/Kiritimati",
        "Asia/Pyongyang",
        "Asia/Seoul",
        "Asia/Almaty",
        "Asia/Qyzylorda",
        "Asia/Qostanay",
        "Asia/Aqtobe",
        "Asia/Aqtau",
        "Asia/Atyrau",
        "Asia/Oral",
        "Asia/Beirut",
        "Asia/Colombo",
        "Africa/Monrovia",
        "Europe/Vilnius",
        "Europe/Luxembourg",
        "Europe/Riga",
        "Africa/Tripoli",
        "Africa/Casablanca",
        "Europe/Monaco",
        "Europe/Chisinau",
        "Pacific/Majuro",
        "Pacific/Kwajalein",
        "Asia/Yangon",
        "Asia/Ulaanbaatar",
        "Asia/Hovd",
        "Asia/Choibalsan",
        "Asia/Macau",
        "America/Martinique",
        "Europe/Malta",
        "Indian/Mauritius",
        "Indian/Maldives",
        "America/Mexico_City",
        "America/Cancun",
        "America/Merida",
        "America/Monterrey",
        "America/Matamoros",
        "America/Mazatlan",
        "America/Chihuahua",
        "America/Ojinaga",
        "America/Hermosillo",
        "America/Tijuana",
        "America/Bahia_Banderas",
        "Asia/Kuala_Lumpur",
        "Asia/Kuching",
        "Africa/Maputo",
        "Africa/Windhoek",
        "Pacific/Noumea",
        "Pacific/Norfolk",
        "Africa/Lagos",
        "America/Managua",
        "Europe/Amsterdam",
        "Europe/Oslo",
        "Asia/Kathmandu",
        "Pacific/Nauru",
        "Pacific/Niue",
        "Pacific/Auckland",
        "Pacific/Chatham",
        "America/Panama",
        "America/Lima",
        "Pacific/Tahiti",
        "Pacific/Marquesas",
        "Pacific/Gambier",
        "Pacific/Port_Moresby",
        "Pacific/Bougainville",
        "Asia/Manila",
        "Asia/Karachi",
        "Europe/Warsaw",
        "America/Miquelon",
        "Pacific/Pitcairn",
        "America/Puerto_Rico",
        "Asia/Gaza",
        "Asia/Hebron",
        "Europe/Lisbon",
        "Atlantic/Madeira",
        "Atlantic/Azores",
        "Pacific/Palau",
        "America/Asuncion",
        "Asia/Qatar",
        "Indian/Reunion",
        "Europe/Bucharest",
        "Europe/Belgrade",
        "Europe/Kaliningrad",
        "Europe/Moscow",
        "Europe/Simferopol",
        "Europe/Kirov",
        "Europe/Astrakhan",
        "Europe/Volgograd",
        "Europe/Saratov",
        "Europe/Ulyanovsk",
        "Europe/Samara",
        "Asia/Yekaterinburg",
        "Asia/Omsk",
        "Asia/Novosibirsk",
        "Asia/Barnaul",
        "Asia/Tomsk",
        "Asia/Novokuznetsk",
        "Asia/Krasnoyarsk",
        "Asia/Irkutsk",
        "Asia/Chita",
        "Asia/Yakutsk",
        "Asia/Khandyga",
        "Asia/Vladivostok",
        "Asia/Ust-Nera",
        "Asia/Magadan",
        "Asia/Sakhalin",
        "Asia/Srednekolymsk",
        "Asia/Kamchatka",
        "Asia/Anadyr",
        "Asia/Riyadh",
        "Pacific/Guadalcanal",
        "Indian/Mahe",
        "Africa/Khartoum",
        "Europe/Stockholm",
        "Asia/Singapore",
        "America/Paramaribo",
        "Africa/Juba",
        "Africa/Sao_Tome",
        "America/El_Salvador",
        "Asia/Damascus",
        "America/Grand_Turk",
        "Africa/Ndjamena",
        "Indian/Kerguelen",
        "Asia/Bangkok",
        "Asia/Dushanbe",
        "Pacific/Fakaofo",
        "Asia/Dili",
        "Asia/Ashgabat",
        "Africa/Tunis",
        "Pacific/Tongatapu",
        "Europe/Istanbul",
        "America/Port_of_Spain",
        "Pacific/Funafuti",
        "Asia/Taipei",
        "Europe/Kiev",
        "Europe/Uzhgorod",
        "Europe/Zaporozhye",
        "Pacific/Wake",
        "America/New_York",
        "America/Detroit",
        "America/Kentucky/Louisville",
        "America/Kentucky/Monticello",
        "America/Indiana/Indianapolis",
        "America/Indiana/Vincennes",
        "America/Indiana/Winamac",
        "America/Indiana/Marengo",
        "America/Indiana/Petersburg",
        "America/Indiana/Vevay",
        "America/Chicago",
        "America/Indiana/Tell_City",
        "America/Indiana/Knox",
        "America/Menominee",
        "America/North_Dakota/Center",
        "America/North_Dakota/New_Salem",
        "America/North_Dakota/Beulah",
        "America/Denver",
        "America/Boise",
        "America/Phoenix",
        "America/Los_Angeles",
        "America/Anchorage",
        "America/Juneau",
        "America/Sitka",
        "America/Metlakatla",
        "America/Yakutat",
        "America/Nome",
        "America/Adak",
        "Pacific/Honolulu",
        "America/Montevideo",
        "Asia/Samarkand",
        "Asia/Tashkent",
        "America/Caracas",
        "Asia/Ho_Chi_Minh",
        "Pacific/Efate",
        "Pacific/Wallis",
        "Pacific/Apia",
        "Africa/Johannesburg",
      ],
      selectedTimezone: ref(null),
      selectedTimeFormat: ref(null),
      selectedDefaultView: ref(null),
      selectedAppointmentCardColor: ref(null),
      visibleStartTime: ref(null),
      visibleEndTime: ref(null),
      errors: ref({ InvalidEndTime: false }),
      toasterStore: useToasterStore(),
      isLoading: ref(false)
    };
  },
  components: {
    Header,
    MobileHeader,
    StickyBottom,
  },
  methods: {
    timeValid(s, e) {
      if (moment(s, "hh:mm A").isSameOrAfter(moment(e, "hh:mm A"))) {
        this.errors.InvalidEndTime = true;
      } else {
        this.errors.InvalidEndTime = false;
      }
    },
    async saveSettings() {
      if (this.errors.InvalidEndTime) {
        this.toasterStore.error({ text: "Fix validation issue to submit!" });
        return;
      }
      var obj = {
        calendar_settings_id: 1,
        time_zone: this.selectedTimezone,
        time_format: this.selectedTimeFormat,
        calender_booking_card_color: this.selectedAppointmentCardColor,
        default_view: this.selectedDefaultView,
        visible_hour_start_time: this.visibleStartTime,
        visible_hour_end_time: this.visibleEndTime,
        appointment_slot: 15,
      };
      const { setCalendarSettings } = useCalendarApi();
      var res = await setCalendarSettings(obj);
      if (res.status) {
        this.toasterStore.success({ text: "Settings Updated!" });
      } else {
        this.toasterStore.error({ text: "Something went wrong!" });
      }
    },
  },
  watch: {
    visibleStartTime(n, o) {
      this.timeValid(n, this.visibleEndTime);
    },
    visibleEndTime(n, o) {
      this.timeValid(this.visibleStartTime, n);
    },
  },
  async mounted() {
    this.isLoading = true;
    const { getSettings } = useCalendarApi();
    var res = await getSettings();
    if (res.status == false) {
      $toast.error("Unable to load data!");
    } else {
      this.selectedTimezone = res.data.time_zone;
      this.selectedDefaultView = res.data.default_view;
      this.selectedTimeFormat = res.data.time_format;
      this.selectedAppointmentCardColor = res.data.calender_booking_card_color;
      this.visibleStartTime = res.data.visible_hour_start_time;
      this.visibleEndTime = res.data.visible_hour_end_time;
    }
    this.isLoading = false
  },
};
</script>

<style scoped src="../../client/add-client/add-client.css" />
<style scoped src="../front-end-booking/front-end-booking.css" />
<style scoped src="../location/location.css" />
<style scoped>
.calender-hour-tittle {
  color: #002478 !important;
  font-size: 1.375rem !important;
  font-weight: 500 !important;
}

.time {
  max-width: 16rem;
  margin-bottom: 0 !important;
}

.select-input {
  margin-bottom: 2rem;
}

.switch-container {
  margin-bottom: 0;
}

.hour {
  flex: 1;
  display: flex;
  column-gap: 1rem;
  margin-left: 4rem;
}

@media (max-width: 950px) {
  .switch-container h3 {
    width: 100%;
    text-align: center;
    margin-bottom: 1.5rem;
    color: var(--blue-font);
  }

  .hour {
    width: 100%;
    margin-left: 0;
  }
}
</style>
