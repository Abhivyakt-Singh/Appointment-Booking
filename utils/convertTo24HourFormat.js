import moment from "moment";

export const convertTo24HourFormat = (time12) => {
  const [time, suffix] = time12?.split(" ");
  let [hours, minutes] = time.split(":");

  if (suffix === "AM" && hours === "12") {
    hours = "00";
  } else if (suffix === "PM" && hours !== "12") {
    hours = String(parseInt(hours, 10) + 12);
  }
  return `${hours}:${minutes}`;
};

export const convertTo12HourFormat = (time24) => {
  const time12 = moment(time24, "HH:mm").format("h:mm A");
  return time12;
};

// Define the calculateHours function
export const calculateHours = (startTime, endTime) => {
  // Parse the start and end times using Moment.js
  const startMoment = moment(startTime, "h:mm A");
  const endMoment = moment(endTime, "h:mm A");

  // Calculate the difference in hours
  const hours = endMoment.diff(startMoment, "hours", true);

  // Return the result
  return hours;
};
