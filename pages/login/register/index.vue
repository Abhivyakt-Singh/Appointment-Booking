<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <Header fromPage="Registration Form" title="New Shop" btnContained="Register" btnContainedType="sumbit" toPage=""
      :isSubmitting="isSubmitting" :crossIcon="false" :headerBtnContain="true" />
    <MobileHeader :title="mobileTitle" fromPage="" blank=" " />
    <div class="card-container">
      <div class="card-main">
        <div class="content-container">
          <div class="info-left none">
            <h5>Basic Details</h5>
            <p>Add your personal information here</p>
          </div>
          <v-card class="input-card">
            <AlertModal :activeToast="toastVar.showToast" :message="toastVar.toastMessage" :type="toastVar.type" />

            <div class="input-container">
              <v-text-field class="details-input" density="comfortable" color="#002478" label="Full Name"
                variant="outlined" v-model.trim="staffInfo.name" :rules="[(v) => !!v || 'Name is required']">
              </v-text-field>
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Phone" variant="outlined"
                v-model.trim="staffInfo.phone"></v-text-field>
            </div>
            <div class="input-container mtInput">
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Email Id"
                variant="outlined" v-model.trim="staffInfo.email"></v-text-field>
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Password"
                variant="outlined" v-model.trim="staffInfo.password"></v-text-field>
            </div>
          </v-card>
        </div>
        <div class="content-container">
          <div class="info-left">
            <h5>Business Details</h5>
            <p>Add your business related information here</p>
          </div>
          <v-card class="input-card">
            <div class="input-container mtInput">
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Business Name"
                variant="outlined" v-model.trim="staffInfo.business_name"></v-text-field>
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Website Link"
                variant="outlined" v-model.trim="staffInfo.website_link"></v-text-field>
            </div>
            <div class="input-container mtInput">
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Business Email"
                variant="outlined" v-model.trim="staffInfo.business_email"></v-text-field>
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Business Phone"
                variant="outlined" v-model.trim="staffInfo.business_phone"></v-text-field>
            </div>
            <div class="input-container mtInput">
              <v-select class="select-input" density="comfortable" label="Country" :items="[
                { title: 'INDIA', value: 0 },
                { title: 'USA', value: 1 },
                { title: 'Canada', value: 2 },
                { title: 'UK', value: 3 },
                { title: 'Australia', value: 4 },
                { title: 'New Zealand', value: 5 },
                { title: 'Ireland', value: 6 },
              ]" variant="outlined" v-model.number="staffInfo.country"></v-select>
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Address Line 1"
                variant="outlined" v-model.trim="staffInfo.address_line1"></v-text-field>
            </div>
            <div class="input-container mtInput">
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Address Line 2"
                variant="outlined" dense v-model.trim="staffInfo.address_line2"></v-text-field>
              <v-text-field density="comfortable" class="details-input" color="#002478" label="City" variant="outlined"
                v-model.trim="staffInfo.city"></v-text-field>
            </div>
            <div class="input-container mtInput">
              <v-text-field density="comfortable" class="details-input" color="#002478" label="State" variant="outlined"
                v-model.trim="staffInfo.state"></v-text-field>
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Zip Code"
                variant="outlined" v-model.number="staffInfo.zipcode"></v-text-field>
            </div>
            <div class="input-container mtInput">
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Latitute"
                variant="outlined" v-model="staffInfo.lat"></v-text-field>
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Longitude"
                variant="outlined" v-model="staffInfo.lng"></v-text-field>
            </div>
            <div class="input-container mtInput">
              <v-select class="select-input" density="comfortable" v-model="staffInfo.currency" label="Currency"
                variant="outlined" :item="['$', 'Rs']" :items="[
                  { title: 'Rupee', value: '₹' },
                  { title: 'Dollar', value: '$' },
                  { title: 'Pound', value: '£' },
                  { title: 'Euro', value: '€' },
                ]"></v-select>
              <v-select class="select-input calender-label" density="comfortable" label="Time Zone" color="#002478"
                :items="timezones" variant="outlined" v-model="staffInfo.time_zone">
              </v-select>
            </div>
          </v-card>
        </div>

        <div class="content-container">
          <div class="info-left">
            <h5>Working Hours</h5>
            <p>Select business hours for your business</p>
          </div>
          <v-card class="input-card">
            <div class="table-container text-center working-table register-table">
              <div class="table-inner register-inner">
                <v-table>
                  <thead>
                    <tr>
                      <th class="text-center blue-font">
                        <p class="day-title">Day</p>
                      </th>
                      <th class="text-center">
                        <p class="day-title">Start Time</p>
                      </th>
                      <th class="text-center">
                        <p class="day-title">End Time</p>
                      </th>
                      <th class="text-center">
                        <p class="day-title">Status</p>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(
                      workingHour, indexHour
                    ) in workingHoursComStore.workingHoursInfo" :key="indexHour">
                      <th class="text-center">{{ workingHour.day }}</th>
                      <th class="text-center">
                        <div class="times">
                          <v-select class="select-input" density="comfortable" label="" color="#002478"
                            :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHour.open"
                            v-model="workingHour.start_time"></v-select>
                          <span v-if="
                            workingHoursComStore.errors[workingHour.day]?.id === 1
                          ">{{
                            workingHoursComStore.errors[workingHour.day]?.massage
                          }}</span>
                        </div>
                      </th>
                      <th class="text-center">
                        <div class="times">
                          <v-select class="select-input" density="comfortable" label="" color="#002478"
                            :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHour.open"
                            v-model="workingHour.end_time"></v-select>
                        </div>
                      </th>
                      <th class="text-center">
                        <div class="switch-container text-center">
                          <v-switch :true-value="true" :false-value="false" hide-details inset color="#071C4D"
                            value="#071C4D" v-model="workingHour.open">
                            <template v-slot:label>
                              <p class="input__label">{{ workingHour.open == 0 ? 'Close' : 'Open' }}</p>
                            </template>
                          </v-switch>
                        </div>
                      </th>
                    </tr>
                  </tbody>
                </v-table>
              </div>
            </div>
          </v-card>
        </div>
      </div>
    </div>
  </v-form>
</template>

<script setup>
import AlertModal from "@/components/alert-modal";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import moment from "moment";
import { useAuthStore } from "~/store/auth";
import { useWorkingHoursComStore } from "@/store/workingHoursCom";

definePageMeta({ layout: false });

const authStore = useAuthStore();
const mobileTitle = ref("Add New Staff");
const workingHoursComStore = useWorkingHoursComStore();

const isSubmitting = ref(false);
const toastVar = ref({
  showToast: false,
  toastMessage: "",
  type: 1,
});

const staffInfo = ref({
  name: "",
  email: "",
  phone: "",
  password: "",
  business_name: "",
  business_email: "",
  business_phone: "",
  address_line1: "",
  address_line2: "",
  lng: "",
  lat: "",
  city: "",
  state: "",
  country: "",
  zipcode: "",
  currency: "",
  time_zone: "",
  website_link: "",
  working_hours: [],
});
const timezones = ref([
  'Europe/Andorra',
  'Asia/Dubai',
  'Asia/Kabul',
  'Europe/Tirane',
  'Asia/Yerevan',
  'Antarctica/Casey',
  'Antarctica/Davis',
  'Antarctica/DumontDUrville',
  'Antarctica/Mawson',
  'Antarctica/Palmer',
  'Antarctica/Rothera',
  'Antarctica/Syowa',
  'Antarctica/Troll',
  'Antarctica/Vostok',
  'America/Argentina/Buenos_Aires',
  'America/Argentina/Cordoba',
  'America/Argentina/Salta',
  'America/Argentina/Jujuy',
  'America/Argentina/Tucuman',
  'America/Argentina/Catamarca',
  'America/Argentina/La_Rioja',
  'America/Argentina/San_Juan',
  'America/Argentina/Mendoza',
  'America/Argentina/San_Luis',
  'America/Argentina/Rio_Gallegos',
  'America/Argentina/Ushuaia',
  'Pacific/Pago_Pago',
  'Europe/Vienna',
  'Australia/Lord_Howe',
  'Antarctica/Macquarie',
  'Australia/Hobart',
  'Australia/Currie',
  'Australia/Melbourne',
  'Australia/Sydney',
  'Australia/Broken_Hill',
  'Australia/Brisbane',
  'Australia/Lindeman',
  'Australia/Adelaide',
  'Australia/Darwin',
  'Australia/Perth',
  'Australia/Eucla',
  'Asia/Baku',
  'America/Barbados',
  'Asia/Dhaka',
  'Europe/Brussels',
  'Europe/Sofia',
  'Atlantic/Bermuda',
  'Asia/Brunei',
  'America/La_Paz',
  'America/Noronha',
  'America/Belem',
  'America/Fortaleza',
  'America/Recife',
  'America/Araguaina',
  'America/Maceio',
  'America/Bahia',
  'America/Sao_Paulo',
  'America/Campo_Grande',
  'America/Cuiaba',
  'America/Santarem',
  'America/Porto_Velho',
  'America/Boa_Vista',
  'America/Manaus',
  'America/Eirunepe',
  'America/Rio_Branco',
  'America/Nassau',
  'Asia/Thimphu',
  'Europe/Minsk',
  'America/Belize',
  'America/St_Johns',
  'America/Halifax',
  'America/Glace_Bay',
  'America/Moncton',
  'America/Goose_Bay',
  'America/Blanc-Sablon',
  'America/Toronto',
  'America/Nipigon',
  'America/Thunder_Bay',
  'America/Iqaluit',
  'America/Pangnirtung',
  'America/Atikokan',
  'America/Winnipeg',
  'America/Rainy_River',
  'America/Resolute',
  'America/Rankin_Inlet',
  'America/Regina',
  'America/Swift_Current',
  'America/Edmonton',
  'America/Cambridge_Bay',
  'America/Yellowknife',
  'America/Inuvik',
  'America/Creston',
  'America/Dawson_Creek',
  'America/Fort_Nelson',
  'America/Vancouver',
  'America/Whitehorse',
  'America/Dawson',
  'Indian/Cocos',
  'Europe/Zurich',
  'Africa/Abidjan',
  'Pacific/Rarotonga',
  'America/Santiago',
  'America/Punta_Arenas',
  'Pacific/Easter',
  'Asia/Shanghai',
  'Asia/Urumqi',
  'America/Bogota',
  'America/Costa_Rica',
  'America/Havana',
  'Atlantic/Cape_Verde',
  'America/Curacao',
  'Indian/Christmas',
  'Asia/Nicosia',
  'Asia/Famagusta',
  'Europe/Prague',
  'Europe/Berlin',
  'Europe/Copenhagen',
  'America/Santo_Domingo',
  'Africa/Algiers',
  'America/Guayaquil',
  'Pacific/Galapagos',
  'Europe/Tallinn',
  'Africa/Cairo',
  'Africa/El_Aaiun',
  'Europe/Madrid',
  'Africa/Ceuta',
  'Atlantic/Canary',
  'Europe/Helsinki',
  'Pacific/Fiji',
  'Atlantic/Stanley',
  'Pacific/Chuuk',
  'Pacific/Pohnpei',
  'Pacific/Kosrae',
  'Atlantic/Faroe',
  'Europe/Paris',
  'Europe/London',
  'Asia/Tbilisi',
  'America/Cayenne',
  'Africa/Accra',
  'Europe/Gibraltar',
  'America/Godthab',
  'America/Danmarkshavn',
  'America/Scoresbysund',
  'America/Thule',
  'Europe/Athens',
  'Atlantic/South_Georgia',
  'America/Guatemala',
  'Pacific/Guam',
  'Africa/Bissau',
  'America/Guyana',
  'Asia/Hong_Kong',
  'America/Tegucigalpa',
  'America/Port-au-Prince',
  'Europe/Budapest',
  'Asia/Jakarta',
  'Asia/Pontianak',
  'Asia/Makassar',
  'Asia/Jayapura',
  'Europe/Dublin',
  'Asia/Jerusalem',
  'Asia/Kolkata',
  'Indian/Chagos',
  'Asia/Baghdad',
  'Asia/Tehran',
  'Atlantic/Reykjavik',
  'Europe/Rome',
  'America/Jamaica',
  'Asia/Amman',
  'Asia/Tokyo',
  'Africa/Nairobi',
  'Asia/Bishkek',
  'Pacific/Tarawa',
  'Pacific/Enderbury',
  'Pacific/Kiritimati',
  'Asia/Pyongyang',
  'Asia/Seoul',
  'Asia/Almaty',
  'Asia/Qyzylorda',
  'Asia/Qostanay',
  'Asia/Aqtobe',
  'Asia/Aqtau',
  'Asia/Atyrau',
  'Asia/Oral',
  'Asia/Beirut',
  'Asia/Colombo',
  'Africa/Monrovia',
  'Europe/Vilnius',
  'Europe/Luxembourg',
  'Europe/Riga',
  'Africa/Tripoli',
  'Africa/Casablanca',
  'Europe/Monaco',
  'Europe/Chisinau',
  'Pacific/Majuro',
  'Pacific/Kwajalein',
  'Asia/Yangon',
  'Asia/Ulaanbaatar',
  'Asia/Hovd',
  'Asia/Choibalsan',
  'Asia/Macau',
  'America/Martinique',
  'Europe/Malta',
  'Indian/Mauritius',
  'Indian/Maldives',
  'America/Mexico_City',
  'America/Cancun',
  'America/Merida',
  'America/Monterrey',
  'America/Matamoros',
  'America/Mazatlan',
  'America/Chihuahua',
  'America/Ojinaga',
  'America/Hermosillo',
  'America/Tijuana',
  'America/Bahia_Banderas',
  'Asia/Kuala_Lumpur',
  'Asia/Kuching',
  'Africa/Maputo',
  'Africa/Windhoek',
  'Pacific/Noumea',
  'Pacific/Norfolk',
  'Africa/Lagos',
  'America/Managua',
  'Europe/Amsterdam',
  'Europe/Oslo',
  'Asia/Kathmandu',
  'Pacific/Nauru',
  'Pacific/Niue',
  'Pacific/Auckland',
  'Pacific/Chatham',
  'America/Panama',
  'America/Lima',
  'Pacific/Tahiti',
  'Pacific/Marquesas',
  'Pacific/Gambier',
  'Pacific/Port_Moresby',
  'Pacific/Bougainville',
  'Asia/Manila',
  'Asia/Karachi',
  'Europe/Warsaw',
  'America/Miquelon',
  'Pacific/Pitcairn',
  'America/Puerto_Rico',
  'Asia/Gaza',
  'Asia/Hebron',
  'Europe/Lisbon',
  'Atlantic/Madeira',
  'Atlantic/Azores',
  'Pacific/Palau',
  'America/Asuncion',
  'Asia/Qatar',
  'Indian/Reunion',
  'Europe/Bucharest',
  'Europe/Belgrade',
  'Europe/Kaliningrad',
  'Europe/Moscow',
  'Europe/Simferopol',
  'Europe/Kirov',
  'Europe/Astrakhan',
  'Europe/Volgograd',
  'Europe/Saratov',
  'Europe/Ulyanovsk',
  'Europe/Samara',
  'Asia/Yekaterinburg',
  'Asia/Omsk',
  'Asia/Novosibirsk',
  'Asia/Barnaul',
  'Asia/Tomsk',
  'Asia/Novokuznetsk',
  'Asia/Krasnoyarsk',
  'Asia/Irkutsk',
  'Asia/Chita',
  'Asia/Yakutsk',
  'Asia/Khandyga',
  'Asia/Vladivostok',
  'Asia/Ust-Nera',
  'Asia/Magadan',
  'Asia/Sakhalin',
  'Asia/Srednekolymsk',
  'Asia/Kamchatka',
  'Asia/Anadyr',
  'Asia/Riyadh',
  'Pacific/Guadalcanal',
  'Indian/Mahe',
  'Africa/Khartoum',
  'Europe/Stockholm',
  'Asia/Singapore',
  'America/Paramaribo',
  'Africa/Juba',
  'Africa/Sao_Tome',
  'America/El_Salvador',
  'Asia/Damascus',
  'America/Grand_Turk',
  'Africa/Ndjamena',
  'Indian/Kerguelen',
  'Asia/Bangkok',
  'Asia/Dushanbe',
  'Pacific/Fakaofo',
  'Asia/Dili',
  'Asia/Ashgabat',
  'Africa/Tunis',
  'Pacific/Tongatapu',
  'Europe/Istanbul',
  'America/Port_of_Spain',
  'Pacific/Funafuti',
  'Asia/Taipei',
  'Europe/Kiev',
  'Europe/Uzhgorod',
  'Europe/Zaporozhye',
  'Pacific/Wake',
  'America/New_York',
  'America/Detroit',
  'America/Kentucky/Louisville',
  'America/Kentucky/Monticello',
  'America/Indiana/Indianapolis',
  'America/Indiana/Vincennes',
  'America/Indiana/Winamac',
  'America/Indiana/Marengo',
  'America/Indiana/Petersburg',
  'America/Indiana/Vevay',
  'America/Chicago',
  'America/Indiana/Tell_City',
  'America/Indiana/Knox',
  'America/Menominee',
  'America/North_Dakota/Center',
  'America/North_Dakota/New_Salem',
  'America/North_Dakota/Beulah',
  'America/Denver',
  'America/Boise',
  'America/Phoenix',
  'America/Los_Angeles',
  'America/Anchorage',
  'America/Juneau',
  'America/Sitka',
  'America/Metlakatla',
  'America/Yakutat',
  'America/Nome',
  'America/Adak',
  'Pacific/Honolulu',
  'America/Montevideo',
  'Asia/Samarkand',
  'Asia/Tashkent',
  'America/Caracas',
  'Asia/Ho_Chi_Minh',
  'Pacific/Efate',
  'Pacific/Wallis',
  'Pacific/Apia',
  'Africa/Johannesburg'
]);

const showToastFun = (message, type) => {
  toastVar.value = {
    showToast: true,
    toastMessage: message,
    type: type,
  };
  setTimeout(() => {
    toastVar.value.showToast = false;
  }, 3000);
};

const onSubmitHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  if (!staffInfo.value.name) {
    // $toast.info("Please fill in all the required fields");
    showToastFun("Please fill in all the required fields", 1);
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  //Email Validation
  let validRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
  if (staffInfo.value.email != "" && !staffInfo.value.email.match(validRegex)) {
    showToastFun("Email is not valid", 1);
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  //Mobile Validation
  let mobileRegex = /^\d{10}$/;
  if (
    staffInfo.value.phone != "" &&
    !staffInfo.value.phone.match(mobileRegex)
  ) {
    showToastFun("Mobile Number is not valid", 1);
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  workingHoursComStore.validateWorkingHours();
  workingHoursComStore.output_data.forEach(e => {
    e.start_time = moment(e.start_time, 'hh:mm A').format('hh:mm A');
    e.end_time = moment(e.end_time, 'hh:mm A').format('hh:mm A');
  });

  try {
    if (!Object.keys(workingHoursComStore.errors).length) {
      authStore.newRegister({
        ...staffInfo.value,
        working_hours: workingHoursComStore.output_data,
      }).then((_response) => showToastFun(message, 0))
        .catch((error) => showToastFun('Something went wrong', 1));
    }
  } catch (error) {
    showToastFun("Something went wrong!", 1);
  }
  isSubmitting.value = !isSubmitting.value;
};
</script>

<style scoped src="../../client/add-client/add-client.css" />
<style scoped src="../../staff/add-staff/add-staff.css" />
<style scoped src="../../staff/staff.css" />
<style scoped src="../../../assets/css/index.css" />
<style scoped>
.staff-para {
  font-size: 1rem;
  color: #566a7f;
  width: 19.313rem;
}

:deep(.v-selection-control) {
  justify-content: center !important;
}

:deep(.v-selection-control .v-label) {
  width: 30% !important;
}

.day-title {
  font-size: 1.375rem;
  font-weight: 600;
}

:deep(.working-table .v-table > .v-table__wrapper > table tr th) .times {
  width: 7rem;
  margin: 0 auto;

  border-radius: 0.31rem;
}

.register-table {
  height: 65vh !important;
  overflow: hidden !important;
}

.register-inner {
  height: 65vh !important;
  overflow: hidden !important;
}

:deep(.v-select .v-field .v-field__input) {
  padding: 1.5rem 0 1.5rem 0.3rem !important;
}

:deep(.v-select .v-field.v-field--appended) {
  padding-right: 0;
}
</style>