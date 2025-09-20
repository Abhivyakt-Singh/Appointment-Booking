import useFetchApi from "./useFetchApi";

export default () => {
  const getAppointmentList = async (data) => {
    try {
      let res = await useFetchApi("/appointment/appointmentList", {
        method: "POST",
        body: data
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const getAppointmentByPages = async (data) => {
    try {
      let res = await useFetchApi("/appointment/appointmentByPages", {
        method: "POST",
        body: data
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const getSettings = async () => {
    try {
      let res = await useFetchApi("/calendar_settings/show", {
        method: "POST",
        body: JSON.stringify({
          calendar_settings_id: 1
        })
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const setCalendarSettings = async (body) => {
    try {
      let res = await useFetchApi("/calendar_settings/update", {
        method: "POST",
        body: JSON.stringify(body)
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  }

  const getCalendarBlockTimes = async (body) => {
    try {
      let res = await useFetchApi("/block_time_for_staff/blockTimeListByDate", {
        method: "POST",
        body: JSON.stringify(body)
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  }

  const getBlockTimeDetails = async (body) => {
    try {
      let res = await useFetchApi("/block_time_for_staff/show", {
        method: "POST",
        body: JSON.stringify(body)
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  }

  return { getAppointmentList, getAppointmentByPages, getSettings, setCalendarSettings, getCalendarBlockTimes, getBlockTimeDetails };
};