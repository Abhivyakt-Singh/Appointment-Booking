import { setupCalendar, Calendar, DatePicker } from "v-calendar";
import "v-calendar/style.css";

// Use plugin defaults (optional)
// app.use(setupCalendar, {})

// Use the components
// app.component('VCalendar', Calendar)
// app.component('VDatePicker', DatePicker)

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component("VCalendar", Calendar);
  nuxtApp.vueApp.component("VDatePicker", DatePicker);
});
