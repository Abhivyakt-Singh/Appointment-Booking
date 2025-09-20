<template>
  <div class="main">
    <div class="header-container">
      <div class="working-hour-header">
        <div class="map-maker">
          <v-icon icon="mdi-map-marker" size="16" />
          <span>FM 529</span>
        </div>
        <div class="right-side">
          <div class="calendar-header-col date-selector flex2">
            <div class="date-picker-container">
              <div @click="handlePrevDate" class="icon">
                <v-icon icon="mdi-chevron-left" size="30" color="#002478" />
              </div>
              <div @click="currentDate = new Date()" class="date-container today">
                <span>Yesterday</span>
              </div>
              <div class="date-container picker">
                <span>{{
                  moment(currentWeekStart).format("ddd DD MMM,YYYY") +
                  " - " +
                  moment(currentWeekEnd).format("ddd DD MMM,YYYY")
                  }}</span>
              </div>
              <div @click="handleNxtWeek" class="icon">
                <v-icon icon="mdi-chevron-right" size="30" color="#002478" />
              </div>
            </div>
          </div>
          <div class="notification">
            <v-icon icon="mdi-bell-outline" size="30" />
          </div>
          <div class="admin position-relative">
            <div class="letter">S</div>
            <div class="status" />
          </div>
        </div>
      </div>
    </div>
    <MobileHeader title="Settings" toPage="/" />
    <div class="card-container working-hour">
      <div class="card-main">
        <div class="container-main">
          <div class="sticky-item">
            <div class="date-slot">
              <div class="blank" />
              <div class="time">
                <div v-for="(weekCol, index) in currentWeekCols" :key="index" class="width">
                  {{ weekCol.date }}
                </div>
              </div>
            </div>
            <div class="business-shifts">
              <div class="business-hour" @click="visible = !visible">
                <span>Business<br />
                  Hours</span>
                <v-icon icon="mdi-pencil" size="18" />
                <div>
                  <p>W 45h</p>
                  <p>M 204h</p>
                </div>
              </div>
              <div class="shift-slot">
                <div class="width shift" v-for="(item, hourIndex) in businessWorkingHour" :key="item.id"
                  @click="getWorkingHourData(item, hourIndex)">
                  <p class="text-right">
                    <v-icon icon="mdi-pencil" size="18" @click="day = !day" />
                  </p>
                  <p>{{ convertTo12HourFormat(item.start_time) }}</p>
                  <p>{{ convertTo12HourFormat(item.end_time) }}</p>
                  <small>{{
                    calculateHours(item.start_time, item.end_time, 12)
                    }}Hrs</small>
                </div>
              </div>
            </div>
          </div>
          <div class="business-shifts working-shift" v-for="(items, hoursIndex) in workingHours" :key="items.id">
            <div class="business-hour" @click="getWorkingHoursData(items)">
              <span>{{ items.name }}</span>
              <v-icon icon="mdi-pencil" size="18" @click="display = !display" />
              <div>
                <p>W 45h</p>
                <p>M 204h</p>
              </div>
            </div>
            <div class="shift-slot" v-for="(item, hourIndex) in items.working_hours" :key="item.id"
              @click="getWorkingHourData(item, hourIndex, items.name)">
              <div class="width shift" v-if="item.open">
                <p class="text-right">
                  <v-icon icon="mdi-pencil" size="18" @click="block = !block" />
                </p>
                <p>{{ convertTo12HourFormat(item.start_time) }}</p>
                <p>{{ convertTo12HourFormat(item.end_time) }}</p>
                <small>{{
                  calculateHours(item.start_time, item.end_time, 12)
                  }}Hrs</small>
              </div>
              <div class="width shift no-shift" v-else>
                <p class="text-right">
                  <v-icon icon="mdi-pencil" size="18" @click="shift = !shift" />
                </p>
                <p>No shift</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="side-bar-container" v-if="visible">
      <v-card>
        <div class="sidebar-header">
          <p />
          <p class="card-title-text">Edit . Business Hours</p>
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="visible = false" />
        </div>
        <div class="sidebar-card-main">
          <v-table class="business-table">
            <tbody v-for="(workingHour, indexHour) in workingHoursComStore.workingHoursInfo" :key="indexHour">
              <tr>
                <td colspan="5" class="border rounded">
              <tr>
                <td>
                  <v-checkbox class="no-wrap" :label="workingHour.day?.substring(0, 3).toUpperCase()"
                    v-model="workingHour.open" @click="workingHour.break_times = []" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHour.open"
                    v-model="workingHour.start_time" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHour.open"
                    v-model="workingHour.end_time" />
                </td>
                <td>
                  {{ calculateHours(workingHour.start_time, workingHour.end_time) }}H
                </td>
                <td>
                  <v-btn class="btn-border" @click="workingHoursComStore.addBreakRow(indexHour)"
                    :disabled="!workingHour.open">
                    <span class="btn-border-text"> Add Break </span></v-btn>
                </td>
              </tr>
              <tr v-for="(break_time, indexBreak) in workingHour.break_times" :key="indexBreak">
                <td>Break</td>
                <td>
                  <v-select class="select-input active" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" v-model="break_time.break_start" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" v-model="break_time.break_end" />
                </td>
                <td>
                  {{ calculateHours(break_time.break_start, break_time.break_end) }}H
                </td>
                <td>
                  <v-icon icon="mdi-delete" color="#FC5A5A" size="22"
                    @click="workingHoursComStore.deleteBreakRow(indexHour, indexBreak)" />
                </td>
              </tr>
              <p class="error-msg" v-if="workingHoursComStore.errors[workingHour.day]">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              <p class="error-msg" v-if="workingHoursComStore.errors[workingHour.day]?.id === 1">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              <p class="error-msg" v-if="(workingHoursComStore.errors[workingHour.day]?.id === 2) & (indexBreak === 0)">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              <p class="error-msg" v-if="(workingHoursComStore.errors[workingHour.day]?.id === 5) & (indexBreak === 1)">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              <p class="error-msg" v-if="(workingHoursComStore.errors[workingHour.day]?.id === 4) & (indexBreak === 0)">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              <p class="error-msg" v-if="(workingHoursComStore.errors[workingHour.day]?.id === 7) & (indexBreak === 1)">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              </td>
              </tr>
            </tbody>
          </v-table>
          <div class="d-flex justify-space-between align-center px-5">
            <h3 class="mr-6">Make changes effective :</h3>
            <v-select class="select-input" density="comfortable" label="Timeframe" color="#002478"
              :items="['Immediately', 'Later']" variant="outlined" />
          </div>
        </div>
        <div class="select-service-btn-container">
          <v-btn color="#002478" class="select-service-btn" @click="show = true">
            <p>Save</p>
          </v-btn>
        </div>
      </v-card>
    </div>
    <div class="side-bar-container staff-working-hour" v-if="display">
      <v-card>
        <div class="sidebar-header">
          <p />
          <p class="card-title-text">
            Edit . Working Hours . {{ formattedWorkingHoursData.staffName }}
          </p>
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="display = false" />
        </div>
        <div class="sidebar-card-main">
          <v-table class="business-table edit-table">
            <tbody v-for="(workingHour, indexHour) in formattedWorkingHoursData.workingHours" :key="indexHour">
              <tr>
                <td colspan="5" class="border rounded">
              <tr>
                <td>
                  <v-checkbox class="no-wrap" :label="workingHour.day?.substring(0, 3).toUpperCase()"
                    v-model="workingHour.open" @click="workingHour.break_times = []" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHour.open"
                    v-model="workingHour.start_time" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHour.open"
                    v-model="workingHour.end_time" />
                </td>
                <td>
                  {{ calculateHours(workingHour.start_time, workingHour.end_time) }}H
                </td>
                <td>
                  <v-btn class="btn-border" @click="addFormattedBreakRow(indexHour)" :disabled="!workingHour.open">
                    <span class="btn-border-text"> Add Break </span>
                  </v-btn>
                </td>
              </tr>
              <tr v-for="(break_time, indexBreak) in workingHour.break_times" :key="indexBreak">
                <td>Break</td>
                <td>
                  <v-select class="select-input active" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" v-model="break_time.break_start" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" v-model="break_time.break_end" />
                </td>
                <td>
                  {{ calculateHours(break_time.break_start, break_time.break_end) }}H
                </td>
                <td>
                  <v-icon icon="mdi-delete" color="#FC5A5A" size="22"
                    @click="deleteFormattedBreakRow(indexHour, indexBreak)" />
                </td>
              </tr>
              <p class="error-msg" v-if="workingHoursComStore.errors[workingHour.day]">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              <p class="error-msg" v-if="workingHoursComStore.errors[workingHour.day]?.id === 1">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              <p class="error-msg" v-if="(workingHoursComStore.errors[workingHour.day]?.id === 2) & (indexBreak === 0)">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              <p class="error-msg" v-if="(workingHoursComStore.errors[workingHour.day]?.id === 5) & (indexBreak === 1)">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              <p class="error-msg" v-if="(workingHoursComStore.errors[workingHour.day]?.id === 4) & (indexBreak === 0)">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              <p class="error-msg" v-if="(workingHoursComStore.errors[workingHour.day]?.id === 7) & (indexBreak === 1)">
                <v-icon size="16">mdi-alert</v-icon>{{ workingHoursComStore.errors[workingHour.day]?.massage }}
              </p>
              </td>
              </tr>
            </tbody>
          </v-table>
          <div class="d-flex justify-space-between align-center px-5">
            <h3 class="mr-6">Make changes effective :</h3>
            <v-select class="select-input" density="comfortable" label="Timeframe" color="#002478"
              :items="['Immediately', 'Later']" variant="outlined" />
          </div>
        </div>
        <div class="select-service-btn-container btn-container">
          <v-btn color="#002478" class="select-service-btn mr-7" variant="outlined">
            <p>Cancel</p>
          </v-btn>
          <v-btn color="#002478" class="select-service-btn" @click="side = true">
            <p>Save</p>
          </v-btn>
        </div>
      </v-card>
    </div>
    <div class="side-bar-container staff-day-working-hour" v-if="block">
      <v-card v-if="workingHourInfo">T
        <div class="sidebar-header">
          <p></p>
          <p class="card-title-text">
            Edit shift . {{ workingHourInfo.name }} .
            {{ moment(workingHourInfo.date).format("ddd, DD MMM, YYYY") }}
          </p>
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="block = false" />
        </div>
        <div class="sidebar-card-main">
          <v-radio-group class="radio" v-model.number="radioType">
            <div class="d-flex mb-6">
              <v-radio :value="1" class="me-4" />
              <div>
                <h3>Repeating Shifts</h3>
                <p>
                  All Mondays beginning with
                  {{ moment(workingHourInfo.date).format("D MMM, YYYY") }}
                </p>
              </div>
            </div>
            <div class="d-flex">
              <v-radio :value="2" class="me-4" />
              <div>
                <h3>This day only</h3>
                <p>
                  Only {{ moment(workingHourInfo.date).format("D MMM, YYYY") }}
                </p>
              </div>
            </div>
          </v-radio-group>
          <v-table class="business-table">
            <tbody>
              <tr>
                <td colspan="5" class="border rounded pa-3">
              <tr>
                <td>
                  <v-checkbox class="no-wrap" :label="workingHourInfo.day.substring(0, 3).toUpperCase()
                    " v-model="workingHourInfo.open" @click="workingHourInfo.break_times = []" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHourInfo.open"
                    v-model="workingHourInfo.start_time" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHourInfo.open"
                    v-model="workingHourInfo.end_time" />
                </td>
                <td>
                  {{ calculateHours(workingHourInfo.start_time, workingHourInfo.end_time) }}H
                </td>
                <td>
                  <v-btn class="btn-border" @click="addBreakRowHandler" :disabled="!workingHourInfo.open">
                    <span class="btn-border-text"> Add Break </span>
                  </v-btn>
                </td>
              </tr>
              <tr v-for="(break_time, indexBreak) in workingHourInfo.break_times" :key="indexBreak">
                <td>Break</td>
                <td>
                  <v-select class="select-input active" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" v-model="break_time.break_start" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" v-model="break_time.break_end" />
                </td>
                <td>
                  {{ calculateHours(break_time.break_start, break_time.break_end) }}H
                </td>
                <td>
                  <v-icon icon="mdi-delete" color="#FC5A5A" size="22" @click="deleteBreakRowHandler(indexBreak)" />
                </td>
              </tr>
              </td>
              </tr>
            </tbody>
          </v-table>
        </div>
        <div class="select-service-btn-container">
          <v-btn color="#002478" class="select-service-btn" @click="staffHoursSubmitHandler">
            <p>Save</p>
          </v-btn>
        </div>
      </v-card>
    </div>
    <div class="side-bar-container business-day-working-hour" v-if="day && workingHourInfo">
      <v-card>
        <div class="sidebar-header">
          <p />
          <p class="card-title-text">
            {{ moment(workingHourInfo?.date).format("D MMM, YYYY") }}
          </p>
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="day = false" />
        </div>
        <div class="sidebar-card-main">
          <v-radio-group class="radio" v-model.number="radioType">
            <div class="d-flex mb-6">
              <v-radio :value="1" class="me-4" />
              <div>
                <h3>Repeating Shifts</h3>
                <p>
                  All Mondays beginning with
                  {{ moment(workingHourInfo?.date).format("D MMM, YYYY") }}
                </p>
              </div>
            </div>
            <div class="d-flex">
              <v-radio :value="2" class="me-4" />
              <div>
                <h3>This day only</h3>
                <p>
                  Only {{ moment(workingHourInfo?.date).format("D MMM, YYYY") }}
                </p>
              </div>
            </div>
          </v-radio-group>
          <v-table class="business-table">
            <tbody>
              <tr>
                <td colspan="5" class="border rounded pa-3">
              <tr>
                <td>
                  <v-checkbox class="no-wrap" :label="workingHourInfo.day.substring(0, 3).toUpperCase()"
                    v-model="workingHourInfo.open" @click="workingHourInfo.break_times = []" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHourInfo.open"
                    v-model="workingHourInfo.start_time" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHourInfo.open"
                    v-model="workingHourInfo.end_time" />
                </td>
                <td>
                  {{ calculateHours(workingHourInfo.start_time, workingHourInfo.end_time) }}H
                </td>
                <td>
                  <v-btn class="btn-border" @click="addBreakRowHandler" :disabled="!workingHourInfo.open">
                    <span class="btn-border-text"> Add Break </span>
                  </v-btn>
                </td>
              </tr>
              <tr v-for="(break_time, indexBreak) in workingHourInfo.break_times" :key="indexBreak">
                <td>Break</td>
                <td>
                  <v-select class="select-input active" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" v-model="break_time.break_start" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" v-model="break_time.break_end" />
                </td>
                <td>
                  {{ calculateHours(break_time.break_start, break_time.break_end) }}H
                </td>
                <td>
                  <v-icon icon="mdi-delete" color="#FC5A5A" size="22" @click="deleteBreakRowHandler(indexBreak)" />
                </td>
              </tr>
              </td>
              </tr>
            </tbody>
          </v-table>
        </div>
        <div class="select-service-btn-container">
          <v-btn color="#002478" class="select-service-btn" @click="businessHoursSubmitHandler">
            <p>Save</p>
          </v-btn>
        </div>
      </v-card>
    </div>
    <div class="side-bar-container" v-if="shift">
      <v-card>
        <div class="sidebar-header">
          <p />
          <p class="card-title-text">
            Edit shift . Annette W . Mon, 8 May, 2023
          </p>
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="shift = false" />
        </div>
        <div class="sidebar-card-main">
          <v-radio-group class="radio">
            <div class="d-flex mb-6">
              <v-radio value="1" class="me-4" />
              <div>
                <h3>Repeating Shifts</h3>
                <p>All Mondays beginning with 8 May, 2023</p>
              </div>
            </div>
            <div class="d-flex">
              <v-radio value="2" class="me-4" />
              <div>
                <h3>This day only</h3>
                <p>Only 8 May, 2023</p>
              </div>
            </div>
          </v-radio-group>
          <v-table class="business-table">
            <tbody>
              <tr>
                <td colspan="5" class="border rounded">
              <tr>
                <td>
                  <v-checkbox label="Shift" @click="disabled = !disabled" class="bold no-wrap" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478" :items="time"
                    variant="outlined" :disabled="disabled" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478" :items="time"
                    variant="outlined" :disabled="disabled" />
                </td>
                <td>10 H</td>
                <td>
                  <v-btn class="btn-border" @click="hide = !hide">
                    <span class="btn-border-text"> Add Break </span>
                  </v-btn>
                </td>
              </tr>
              <tr v-if="hide">
                <td>Break</td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478" :items="time"
                    variant="outlined" :disabled="disabled" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478" :items="time"
                    variant="outlined" :disabled="disabled" />
                </td>
                <td>10 H</td>
                <td>
                  <v-icon icon="mdi-delete" color="#FC5A5A" size="22" />
                </td>
              </tr>
              </td>
              </tr>
            </tbody>
          </v-table>
        </div>
        <div class="select-service-btn-container">
          <v-btn color="#002478" class="select-service-btn">
            <p>Save</p>
          </v-btn>
        </div>
      </v-card>
    </div>
    <div class="side-bar-container after-edit" v-if="show">
      <v-card>
        <div class="sidebar-card-main update_card">
          <div class="clock_image">
            <img src="~/assets/images/clock.png" alt="" />
          </div>

          <h1>Adjust Working Hours ?</h1>
          <p>
            Would you like to update working hours for your staff & resources to agree with your new business hours ?
          </p>
          <small>Warning : If you choose to update any customization to future shifts will be lost.</small>
        </div>
        <div class="select-service-btn-container after-save">
          <v-btn color="#002478" class="select-service-btn" @click="onSubmitHandler">
            <p>Update</p>
          </v-btn>
          <v-btn color="#002478" class="select-service-btn">
            <p>Don't Update</p>
          </v-btn>
          <v-btn color="#fff" class="select-service-btn cancel_btn" @click="show = false">
            <p>Cancel</p>
          </v-btn>
        </div>
      </v-card>
    </div>
    <div class="side-bar-container after-edit" v-if="side">
      <v-card>
        <div class="sidebar-card-main update_card">
          <div class="clock_image">
            <img src="~/assets/images/clock.png" alt="" />
          </div>

          <h1>Conflicts with existing appointments</h1>
          <p>
            Applying changes to the current working hours will result in conflicts with existing appointments. Are you
            sure you want to apply
            these changes?
          </p>
        </div>
        <div class="select-service-btn-container after-save">
          <v-btn color="#002478" class="select-service-btn" @click="workingHourSubmitHandler">
            <p>Apply New Business Hours</p>
          </v-btn>
          <v-btn color="#fff" class="select-service-btn cancel_btn" @click="side = false">
            <p>Cancel</p>
          </v-btn>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import moment from "moment";
import { useWorkingHoursComStore } from "@/store/workingHoursCom";
import { calculateHours, convertTo12HourFormat } from "@/utils/convertTo24HourFormat";
import { convertToScheduleByData } from "@/utils/convertToSchedule";

const workingHoursComStore = useWorkingHoursComStore();
const { getWorkingHours, updateWorkingHours } = useWorkingHours();
const { staffHoursCreate } = useblockTimeStaffHours();
const { businessHoursCreate } = useblockTimeBusinessHours();
const { getBusinessWorkingHour } = useBusiness();
const { $toast } = useNuxtApp();
const { updateBusinessWorkingHour, updateDayHour } = useBusinessWorkingHour();

const disabled = ref(false);
const hide = ref(false);
const block = ref(false);
const day = ref(false);
const shift = ref(false);
const workingHours = ref([]);
const businessWorkingHour = ref([]);
const currentDate = ref(new Date());
const currentWeekStart = ref(moment(currentDate.value).startOf("isoWeek"));
const currentWeekEnd = ref(moment(currentDate.value).endOf("isoWeek"));
const currentWeekCols = ref([]);
let visible = ref(false);
let show = ref(false);
let display = ref(false);
let side = ref(false);
const workingHourInfo = ref(null);
const radioType = ref(1);
const formattedWorkingHoursData = ref({
  staffName: "",
  staffId: "",
  workingHours: "",
});
const time = ref([
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
  "9:00 PM",
]);

// week time format
for (
  let i = currentWeekStart.value.clone();
  i.isSameOrBefore(currentWeekEnd.value);
  i.add(1, "days")
) {
  currentWeekCols.value.push({
    date: i.format("ddd DD MMM"),
    day: i.format("dddd"),
    dateFormat: i.format("YYYY-MM-DD"),
  });
}

const handleNxtWeek = () => {
  currentDate.value = moment(currentDate.value).add(1, "weeks").toDate();
};

const handlePrevDate = () => {
  currentDate.value = moment(currentDate.value).subtract(1, "weeks").toDate();
};

watch(
  () => currentDate.value,
  () => {
    currentWeekStart.value = moment(currentDate.value).startOf("week");
    currentWeekEnd.value = moment(currentDate.value).endOf("week");
    currentWeekCols.value = [];
    for (
      let i = currentWeekStart.value;
      i <= currentWeekEnd.value;
      i = i.add(1, "days")
    ) {
      currentWeekCols.value.push({
        date: i.format("ddd DD MMM"),
        day: i.format("dddd"),
        dateFormat: i.format("YYYY-MM-DD"),
      });
    }
  }
);

const getWorkingHourData = (schedule, hourIndex, scheduleName = "") => {
  const breakTimes = [];
  const breakStart1 = schedule.break_start1
    ? schedule.break_start1
    : schedule.break1_start;
  const breakEnd1 = schedule.break_end1
    ? schedule.break_end1
    : schedule.break1_end;
  const breakStart2 = schedule.break_start2
    ? schedule.break_start2
    : schedule.break2_start;
  const breakEnd2 = schedule.break_end2
    ? schedule.break_end2
    : schedule.break2_end;
  if (breakStart1 !== "00:00:00" && breakEnd1 !== "00:00:00") {
    breakTimes.push({
      break_start: convertTo12HourFormat(breakStart1),
      break_end: convertTo12HourFormat(breakEnd1),
    });
    if (breakStart2 !== "00:00:00" && breakEnd2 !== "00:00:00") {
      breakTimes.push({
        break_start: convertTo12HourFormat(breakStart2),
        break_end: convertTo12HourFormat(breakEnd2),
      });
    }
  }

  workingHourInfo.value = {
    ...schedule,
    open: schedule.open === 1 ? true : false,
    end_time: convertTo12HourFormat(schedule.end_time),
    start_time: convertTo12HourFormat(schedule.start_time),
    break_times: breakTimes,
    name: scheduleName,
    date: currentWeekCols.value[hourIndex]?.dateFormat,
  };
};

const getWorkingHoursData = (items) => {
  formattedWorkingHoursData.value.staffName = items.name;
  formattedWorkingHoursData.value.staffId = items.id;
  formattedWorkingHoursData.value.workingHours = [];

  if (items.working_hours.length) {
    items.working_hours.forEach((schedule) => {
      // Define the breakTimes array
      const breakTimes = [];

      // Check if there is a first break
      if (
        schedule.break_start1 !== "00:00:00" &&
        schedule.break_end1 !== "00:00:00"
      ) {
        breakTimes.push({
          break_start: convertTo12HourFormat(schedule.break_start1),
          break_end: convertTo12HourFormat(schedule.break_end1),
        });
      }

      // Check if there is a second break
      if (
        schedule.break_start2 !== "00:00:00" &&
        schedule.break_end2 !== "00:00:00"
      ) {
        breakTimes.push({
          break_start: convertTo12HourFormat(schedule.break_start2),
          break_end: convertTo12HourFormat(schedule.break_end2),
        });
      }

      // Create the working hour info object
      // Push the formatted working hour info to the result array
      formattedWorkingHoursData.value.workingHours.push({
        ...schedule,
        open: schedule.open === 1 ? true : false,
        end_time: convertTo12HourFormat(schedule.end_time),
        start_time: convertTo12HourFormat(schedule.start_time),
        break_times: breakTimes,
      });
    });
  } else {
    formattedWorkingHoursData.value.workingHours =
      workingHoursComStore.workingHoursInfo;
  }
};

const addBreakRowHandler = () => {
  if (workingHourInfo.value.break_times.length >= 2) {
    return $toast.info("You can only add two breaks per day");
  }
  const newBreakRow = {
    // Create a new break row data
    break_start: "12:00 AM",
    break_end: "11:00 PM",
  };
  workingHourInfo.value.break_times.splice(
    workingHourInfo.value.break_times.length,
    0,
    newBreakRow
  );
};

const deleteBreakRowHandler = (breakIndex) => {
  workingHourInfo.value.break_times.splice(breakIndex, 1);
};

const addFormattedBreakRow = (indexHour) => {
  if (
    formattedWorkingHoursData.value.workingHours[indexHour].break_times
      .length >= 2
  ) {
    return $toast.info("You can only add two breaks per day");
  }
  const newBreakRow = {
    // Create a new break row data
    break_start: "12:00 AM",
    break_end: "11:45 PM",
  };
  formattedWorkingHoursData.value.workingHours[indexHour].break_times.splice(
    indexHour + 1,
    0,
    newBreakRow
  );
};

const deleteFormattedBreakRow = (index, breakIndex) => {
  formattedWorkingHoursData.value.workingHours[index].break_times.splice(breakIndex, 1);
};

const workingHourSubmitHandler = async () => {
  workingHoursComStore.validateWorkingHours(
    formattedWorkingHoursData.value.workingHours
  );
  if (Object.keys(workingHoursComStore.errors).length) {
    side.value = false;
    return;
  }
  const { status, errors, message } = await updateWorkingHours({
    staff_id: formattedWorkingHoursData.value.staffId,
    working_hours: workingHoursComStore.output_data.map(
      (
        { break1_start, break1_end, break2_start, break2_end, ...rest },
        index
      ) => ({
        ...rest,
        break_start1: break1_start,
        break_end1: break1_end,
        break_start2: break2_start,
        break_end2: break2_end,
        day_no: index,
      })
    ),
  });
  if (status) {
    $toast.success(message);
    display.value = false;
    side.value = false;
  } else {
    $toast.error(errors);
  }
};

const businessHoursSubmitHandler = async () => {
  workingHoursComStore.validateWorkingHours([workingHourInfo.value]);
  if (Object.keys(workingHoursComStore.errors).length) {
    side.value = false;
    return;
  }

  const {
    break1_start: break_start_time,
    break1_end: break_end_time,
    break2_start: break_2_start_time,
    break2_end: break_2_end_time,
    open,
    start_time,
    end_time,
    duration,
  } = workingHoursComStore.output_data[0];
  const updatedInfo = {
    break_start_time,
    break_end_time,
    break_2_start_time,
    break_2_end_time,
    duration,
    start_time,
    end_time,
    date: moment(workingHourInfo.value.date).format("YYYY/MM/DD"),
    open: open ? 1 : 0,
    day_no: workingHourInfo.value.day_no,
    staff_id: workingHourInfo.value.staff_id,
    day: workingHourInfo.value.day,
  };
  const { status, errors, message } = await businessHoursCreate(updatedInfo);

  if (status) {
    $toast.success(message);
    display.value = false;
    side.value = false;
  } else {
    $toast.error(errors);
  }
};

const staffHoursSubmitHandler = async () => {
  workingHoursComStore.validateWorkingHours([workingHourInfo.value]);
  if (Object.keys(workingHoursComStore.errors).length) {
    side.value = false;
    return;
  }

  if (radioType.value === 1) {
    const { status, errors, message } = await updateDayHour({
      ...workingHoursComStore.output_data[0],
      day_no: workingHourInfo.value.day_no,
    });

    if (status) {
      $toast.success(message);
      display.value = false;
      side.value = false;
    } else {
      $toast.error(errors);
    }
    return;
  }

  const {
    break1_start: break_start_time,
    break1_end: break_end_time,
    break2_start: break_2_start_time,
    break2_end: break_2_end_time,
    open,
    start_time,
    end_time,
    duration,
  } = workingHoursComStore.output_data[0];
  const updatedInfo = {
    break_start_time,
    break_end_time,
    break_2_start_time,
    break_2_end_time,
    duration,
    start_time,
    end_time,
    date: moment(workingHourInfo.value.date).format("YYYY/MM/DD"),
    open: open ? 1 : 0,
    day_no: workingHourInfo.value.day_no,
    staff_id: workingHourInfo.value.staff_id,
    day: workingHourInfo.value.day,
  };
  const { status, errors, message } = await staffHoursCreate(updatedInfo);

  if (status) {
    $toast.success(message);
    display.value = false;
    side.value = false;
  } else {
    $toast.error(errors);
  }
};

const onSubmitHandler = async () => {
  workingHoursComStore.validateWorkingHours();
  try {
    if (!Object.keys(workingHoursComStore.errors).length) {
      const data = await updateBusinessWorkingHour({
        working_hours: workingHoursComStore.output_data,
      });
      $toast.success(data?.message);
      const { data: data1 } = await getBusinessWorkingHour();
      businessWorkingHour.value = data1;
      visible.value = false;
    }
  } catch (error) {
    $toast.error("Something went wrong!");
  } finally {
    show.value = false;
  }
};

onBeforeMount(async () => {
  const { data: data1 } = await getBusinessWorkingHour();
  businessWorkingHour.value = data1;
  workingHoursComStore.workingHoursInfo = convertToScheduleByData(data1);
  const { data } = await getWorkingHours({
    start_date: moment(currentDate.value).startOf("week").format("YYYY-MM-DD"),
    end_date: moment(currentDate.value).endOf("week").format("YYYY-MM-DD"),
  });
  workingHours.value = data;
});
</script>

<style scoped src="./working-hour.css" />