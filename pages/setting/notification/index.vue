<template>
  <div class="main bg-color">
    <MobileHeader title="Notification" toPage="/setting" blank_end=" " />
    <NewHeader fromPage="Setting" title="Notification" toPage="/setting" toCenterPage="/settings/notification"
      rightArrow="true" />
    <div class="card-container">
      <div class="promocode position-relative card-bg-color">
        <v-tabs v-model="tab" class="tabs">
          <v-tab value="one" v-if="isPermissionGrantHandler('edit_customer_notification')">Customer</v-tab>
          <v-tab value="two" v-if="isPermissionGrantHandler('edit_staff_notification')">Staff</v-tab>
        </v-tabs>

        <div class="notification-scroll">
          <v-window v-model="tab">
            <v-window-item value="one" v-if="template.customer.length > 0">
              <v-card class="shadow mt-4 card-one">
                <h2 class="card-title-text">Email Settings</h2>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Send an email -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in template.customer.filter((e) => e.type == 0).slice(0, -1)"
                      :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="getUpdateSetting(item.id, 0, item.value)" color="#47c43c" value="#47c43c"
                        class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Email extras -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch w-100">
                      <v-switch :label="template.customer.filter((e) => e.type == 0)[
                        template.customer.filter((e) => e.type == 0)
                          .length - 1
                      ].name
                        " v-model.number="template.customer.filter((e) => e.type == 0)[
                          template.customer.filter((e) => e.type == 0)
                            .length - 1
                        ].value
                          " :true-value="1" :false-value="0" @update:modelValue="
                            getUpdateSetting(
                              template.customer.filter((e) => e.type == 0)[
                                template.customer.filter((e) => e.type == 0)
                                  .length - 1
                              ].id,
                              0,
                              template.customer.filter((e) => e.type == 0)[
                                template.customer.filter((e) => e.type == 0)
                                  .length - 1
                              ].value
                            )
                            " color="#47c43c" value="#47c43c" class="custom-switch" inset />
                    </div>
                  </div>
                </div>
              </v-card>
              <v-card class="shadow mt-4">
                <h2 class="card-title-text">Text Message Settings</h2>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Send text message - -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in template.customer.filter((e) => e.type == 1)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="getUpdateSetting(item.id, 0, item.value)" color="#47c43c" value="#47c43c"
                        class="custom-switch" inset />
                    </div>
                  </div>
                </div>
              </v-card>
              <v-card class="shadow mt-4">
                <h2 class="card-title-text">Push Notification Settings</h2>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Send Push Notification -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in template.customer
                      .filter((e) => e.type == 2)
                      .slice(0, -1)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="getUpdateSetting(item.id, 0, item.value)" color="#47c43c" value="#47c43c"
                        class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Push Notification extras -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch w-100">
                      <v-switch :label="template.customer.filter((e) => e.type == 2)[
                        template.customer.filter((e) => e.type == 2)
                          .length - 1
                      ].name
                        " v-model.number="template.customer.filter((e) => e.type == 2)[
                          template.customer.filter((e) => e.type == 2)
                            .length - 1
                        ].value
                          " :true-value="1" :false-value="0" @update:modelValue="
                            getUpdateSetting(
                              template.customer.filter((e) => e.type == 2)[
                                template.customer.filter((e) => e.type == 2)
                                  .length - 1
                              ].id,
                              0,
                              template.customer.filter((e) => e.type == 2)[
                                template.customer.filter((e) => e.type == 2)
                                  .length - 1
                              ].value
                            )
                            " color="#47c43c" value="#47c43c" class="custom-switch" inset />
                    </div>
                  </div>
                </div>
              </v-card>
              <v-card class="shadow mt-4">
                <h2 class="card-title-text">Appointment Reminder</h2>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>
                    How would you like to remind customers of upcoming
                    appointments ?
                  </p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in template.customer
                      .filter((e) => e.type == 3)
                      .slice(0, 3)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="getUpdateSetting(item.id, 0, item.value)" color="#47c43c" value="#47c43c"
                        class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Reminder Lead Time -</p>
                  <div class="switch-wrapper">
                    <p class="font-weight-regular">
                      Send reminder to customer :
                    </p>
                    <div class="d-flex align-center reminder appointment-reminder mt-4 pb-4">
                      <v-select class="details-input" :items="[
                        { title: '0 Day', value: '0' },
                        { title: '1 Day', value: '1' },
                        { title: '2 Day', value: '2' },
                        { title: '3 Day', value: '3' },
                        { title: '4 Day', value: '4' },
                        { title: '5 Day', value: '5' },
                      ]" variant="outlined" item-title="title" item-value="value" v-model="template.customer.filter((e) => e.type == 3)[3]
                        .value
                        " @update:modelValue="
                          getUpdateSetting(
                            template.customer.filter((e) => e.type == 3)[3]
                              .id,
                            0,
                            template.customer.filter((e) => e.type == 3)[3]
                              .value
                          )
                          ">
                        <template v-slot:selection="{ item }">
                          {{ item.value + ' Day' }}
                        </template>
                      </v-select>
                      <v-select class="details-input" :items="[
                        { title: '0 Hour', value: '0' },
                        { title: '1 Hour', value: '1' },
                        { title: '2 Hour', value: '2' },
                        { title: '3 Hour', value: '3' },
                        { title: '4 Hour', value: '4' },
                        { title: '5 Hour', value: '5' },
                        { title: '6 Hour', value: '6' },
                        { title: '7 Hour', value: '7' },
                        { title: '8 Hour', value: '8' },
                        { title: '9 Hour', value: '9' },
                        { title: '10 Hour', value: '10' },
                        { title: '11 Hour', value: '11' },
                        { title: '12 Hour', value: '12' },
                      ]" variant="outlined" item-title="title" item-value="value" v-model="template.customer.filter((e) => e.type == 3)[4]
                        .value
                        " @update:modelValue="
                          getUpdateSetting(
                            template.customer.filter((e) => e.type == 3)[4]
                              .id,
                            0,
                            template.customer.filter((e) => e.type == 3)[4]
                              .value
                          )
                          ">
                        <template v-slot:selection="{ item }">
                          {{ item.value + ' Hour' }}
                        </template>
                      </v-select>
                      <v-select class="details-input"
                        :items="[{ title: '0 Min', value: '0' }, { title: '30 Min', value: '30' }]" variant="outlined"
                        item-title="title" item-value="value" v-model="template.customer.filter((e) => e.type == 3)[5]
                          .value
                          " @update:modelValue="
                            getUpdateSetting(
                              template.customer.filter((e) => e.type == 3)[5]
                                .id,
                              0,
                              template.customer.filter((e) => e.type == 3)[5]
                                .value
                            )
                            ">
                        <template v-slot:selection="{ item }">
                          {{ item.value + ' Min' }}
                        </template>
                      </v-select>
                      <h6>Prior to each appointment</h6>
                    </div>
                  </div>
                </div>
              </v-card>
              <v-card class="shadow mt-4">
                <h2 class="card-title-text">Book Again Reminder</h2>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>
                    How would you like to remind customers of book again ?
                  </p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in template.customer
                      .filter((e) => e.type == 4)
                      .slice(0, 3)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="
                          getUpdateSetting(item.id, 0, item.value)
                          " color="#47c43c" value="#47c43c" class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Reminder Lead Time -</p>
                  <div class="switch-wrapper">
                    <p class="font-weight-regular">
                      Send reminder to customer :
                    </p>
                    <div class="d-flex align-center reminder mt-4 pb-4">
                      <v-select class="details-input" :items="[
                        { title: '1 Week', value: '1' },
                        { title: '2 Week', value: '2' },
                        { title: '3 Week', value: '3' },
                        { title: '4 Week', value: '4' },
                        { title: '5 Week', value: '5' },
                        { title: '6 Week', value: '6' },
                      ]" variant="outlined" item-title="title" item-value="value" v-model="template.customer.filter((e) => e.type == 4)[3]
                        .value
                        " @update:modelValue="
                          getUpdateSetting(
                            template.customer.filter((e) => e.type == 4)[3]
                              .id,
                            0,
                            template.customer.filter((e) => e.type == 4)[3]
                              .value
                          )
                          ">
                        <template v-slot:selection="{ item }">
                          {{ item.value + ' Week' }}
                        </template>
                      </v-select>
                    </div>
                  </div>
                </div>
              </v-card>
            </v-window-item>

            <v-window-item value="two" v-if="template.staff.length > 0">
              <v-card class="shadow mt-4">
                <h2 class="card-title-text">Email Settings</h2>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Send an email -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in template.staff.filter(
                      (e) => e.type == 0
                    )" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="
                          getUpdateSetting(item.id, 0, item.value)
                          " color="#47c43c" value="#47c43c" class="custom-switch" inset />
                    </div>
                  </div>
                </div>
              </v-card>
              <v-card class="shadow mt-4">
                <h2 class="card-title-text">Text Message Settings</h2>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Send text message - -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in template.staff.filter(
                      (e) => e.type == 1
                    )" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="
                          getUpdateSetting(item.id, 0, item.value)
                          " color="#47c43c" value="#47c43c" class="custom-switch" inset />
                    </div>
                  </div>
                </div>
              </v-card>
              <v-card class="shadow mt-4">
                <h2 class="card-title-text">Push Notification Settings</h2>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Send Push Notification -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in template.staff.filter(
                      (e) => e.type == 2
                    )" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="
                          getUpdateSetting(item.id, 0, item.value)
                          " color="#47c43c" value="#47c43c" class="custom-switch" inset />
                    </div>
                  </div>
                </div>
              </v-card>
              <v-card class="shadow mt-4">
                <h2 class="card-title-text">Appointment Reminder</h2>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>
                    How would you like to remind customers of upcoming
                    appointments ?
                  </p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in template.staff
                      .filter((e) => e.type == 3)
                      .slice(0, 3)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="
                          getUpdateSetting(item.id, 0, item.value)
                          " color="#47c43c" value="#47c43c" class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Reminder Lead Time -</p>
                  <div class="switch-wrapper">
                    <p class="font-weight-regular">
                      Send reminder to staff :
                    </p>
                    <div class="d-flex align-center reminder appointment-reminder mt-4 pb-4">
                      <v-select class="details-input" :items="[
                        { title: '0 Day', value: '0' },
                        { title: '1 Day', value: '1' },
                        { title: '2 Day', value: '2' },
                        { title: '3 Day', value: '3' },
                        { title: '4 Day', value: '4' },
                        { title: '5 Day', value: '5' },
                      ]" variant="outlined" item-title="title" item-value="value" v-model="template.staff.filter((e) => e.type == 3)[3].value
                        " @update:modelValue="
                          getUpdateSetting(
                            template.staff.filter((e) => e.type == 3)[3].id,
                            0,
                            template.staff.filter((e) => e.type == 3)[3].value)">
                        <template v-slot:selection="{ item }">
                          {{ item.value + ' Day' }}
                        </template>
                      </v-select>
                      <v-select class="details-input" :items="[
                        { title: '0 Hour', value: '0' },
                        { title: '1 Hour', value: '1' },
                        { title: '2 Hour', value: '2' },
                        { title: '3 Hour', value: '3' },
                        { title: '4 Hour', value: '4' },
                        { title: '5 Hour', value: '5' },
                        { title: '6 Hour', value: '6' },
                        { title: '7 Hour', value: '7' },
                        { title: '8 Hour', value: '8' },
                        { title: '9 Hour', value: '9' },
                        { title: '10 Hour', value: '10' },
                        { title: '11 Hour', value: '11' },
                        { title: '12 Hour', value: '12' },
                      ]" variant="outlined" item-title="title" item-value="value" v-model="template.staff.filter((e) => e.type == 3)[4].value
                        " @update:modelValue="
                          getUpdateSetting(
                            template.staff.filter((e) => e.type == 3)[4].id,
                            0,
                            template.staff.filter((e) => e.type == 3)[4].value)">
                        <template v-slot:selection="{ item }">
                          {{ item.value + ' Hour' }}
                        </template>
                      </v-select>
                      <v-select class="details-input"
                        :items="[{ title: '0 Min', value: '0' }, { title: '30 Min', value: '30' }]" variant="outlined"
                        item-title="title" item-value="value" v-model="template.staff.filter((e) => e.type == 3)[5].value
                          " @update:modelValue="
                            getUpdateSetting(
                              template.staff.filter((e) => e.type == 3)[5].id,
                              0,
                              template.staff.filter((e) => e.type == 3)[5].value)">
                        <template v-slot:selection="{ item }">
                          {{ item.value + ' Min' }}
                        </template>
                      </v-select>
                      <h6>Prior to each appointment</h6>
                    </div>
                  </div>
                </div>
              </v-card>
            </v-window-item>

            <v-window-item value="three" v-if="false">
              <v-card class="shadow mt-4">
                <h2 class="card-title-text">
                  Customize your client notification templates
                </h2>
                <div class="d-flex flex-wrap customize-wrapper mt-4">
                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">New appointment is booked</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                    <div class="d-flex align-center">
                      <h5>SMS Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>

                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">Appointment updated / rescheduled</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                    <div class="d-flex align-center">
                      <h5>Appointment cancelled</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>

                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">Appointment cancelled</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                    <div class="d-flex align-center">
                      <h5>SMS Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>
                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">Invitation email to client</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>
                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">Quick sale completed</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>
                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">
                      Thank you message for submitting review
                    </h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>
                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">Thank you message for visiting</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>SMS Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>
                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">Reminder for upcoming appointments</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                    <div class="d-flex align-center">
                      <h5>SMS Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>
                </div>
              </v-card>
              <v-card class="shadow mt-4">
                <h2 class="card-title-text">
                  Customize your staff notification templates
                </h2>
                <div class="d-flex flex-wrap customize-wrapper mt-4">
                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">New appointment is booked</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                    <div class="d-flex align-center">
                      <h5>SMS Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>

                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">Appointment updated / rescheduled</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                    <div class="d-flex align-center">
                      <h5>Appointment cancelled</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>

                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">Appointment cancelled</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                    <div class="d-flex align-center">
                      <h5>SMS Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>
                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">Invitation email to staff</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>

                  <v-card class="shadow customize pa-4">
                    <h4 class="mb-5">Reminder for upcoming appointments</h4>
                    <div class="d-flex align-center mb-4">
                      <h5>Email Template</h5>
                      <v-icon color="#566A7F">mdi-eye</v-icon>
                      <v-icon color="#566A7F">mdi-pencil</v-icon>
                    </div>
                  </v-card>
                </div>
              </v-card>
            </v-window-item>
            <v-window-item value="four" v-if="stream.length > 0">
              <v-card class="shadow activity mt-4">
                <h2 class="card-title-text">
                  Customize your activity stream
                </h2>
                <p>
                  customize activity stream to get notifications in dashboard
                  and app
                </p>
                <hr class="my-4" />
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Appointments -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in stream.filter((e) => e.type == 0)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="
                          getUpdateSetting(item.id, 1, item.value)
                          " color="#47c43c" value="#47c43c" class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Client -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in stream.filter((e) => e.type == 1)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="getUpdateSetting(item.id, 1, item.value)" color="#47c43c" value="#47c43c"
                        class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Staff -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in stream.filter((e) => e.type == 2)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="getUpdateSetting(item.id, 1, item.value)" color="#47c43c" value="#47c43c"
                        class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Service -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in stream.filter((e) => e.type == 3)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="getUpdateSetting(item.id, 1, item.value)" color="#47c43c" value="#47c43c"
                        class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Payment -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in stream.filter((e) => e.type == 4)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="getUpdateSetting(item.id, 1, item.value)" color="#47c43c" value="#47c43c"
                        class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Product -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in stream.filter((e) => e.type == 5)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="getUpdateSetting(item.id, 1, item.value)" color="#47c43c" value="#47c43c"
                        class="custom-switch" inset />
                    </div>
                  </div>
                </div>
                <div class="d-flex flex-wrap tab-content mt-4">
                  <p>Other -</p>
                  <div class="d-flex align-center flex-wrap switch-wrapper">
                    <div class="switch" v-for="item in stream.filter((e) => e.type == 6)" :key="item.id">
                      <v-switch :label="item.name" v-model.number="item.value" :true-value="1" :false-value="0"
                        @update:modelValue="getUpdateSetting(item.id, 1, item.value)" color="#47c43c" value="#47c43c"
                        class="custom-switch" inset />
                    </div>
                  </div>
                </div>
              </v-card>
            </v-window-item>
          </v-window>
        </div>
      </div>
    </div>
    <div v-if="currentView === 'settings'">
      <BottomNavigation />
    </div>
    <ToastModal />
  </div>
</template>

<script setup>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import NewHeader from "../../../components/setting/newHeader.vue";
import ToastModal from "@/components/toast-modal";
import { useToasterStore } from "@/store/toaster";

useHead({ title: "Settings/Notification" });

const { getTemplateSetting, updateSetting } = useTemplate();
const toasterStore = useToasterStore();
const currentView = ref("settings");
const tab = ref(null);
const stream = ref([]);
const template = ref({
  customer: [],
  staff: [],
});

const getUpdateSetting = async (id, type, value) => {
  const { status, errors, message } = await updateSetting({
    id: id,
    type: type,
    value: value,
  });
  if (status) {
    toasterStore.success({ text: message });
  } else {
    toasterStore.error({ text: errors });
  }
};

onBeforeMount(async () => {
  const { data } = await getTemplateSetting();
  data.template.forEach((e) => {
    if (e.isStaff == 0) {
      e.value = parseInt(e.value);
      template.value.customer.push(e);
    } else {
      e.value = parseInt(e.value);
      template.value.staff.push(e);
    }
  });
  tab.value = 'one';
  data.stream.forEach((e) => {
    e.value = parseInt(e.value);
    stream.value.push(e);
  });
});
</script>

<style scoped src="./notification.css" />
<style scoped src="../../setting/promo-code/promo-code.css" />
<style scoped>
.promocode {
  width: 100%;
  overflow-y: scroll;
  padding: 1rem;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

@media (max-width: 950px) {
  .promocode {
    padding-bottom: 5rem;
  }
}
</style>