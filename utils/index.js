export function endTimeStart(startTime, slots) {
  var startIndex = slots.indexOf(removeLeadingZero(startTime));
  if (startIndex == -1) {
    return [];
  }
  var timesFromSelectedTime;
  return (timesFromSelectedTime = slots.slice(startIndex + 1));
}

export function getInitials(name) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("");
}

export function removeLeadingZero(time) {
  return time?.charAt(0) === "0" ? time?.substring(1) : time;
}

export function timeSlotsFun(startingTime, endingTime, intervalMinutes = 10) {
  const startTime = new Date(`2000-01-01 ${startingTime}`);
  const endTime = new Date(`2000-01-01 ${endingTime}`);
  const timeSlots = [];
  let currentTime = startTime;
  while (currentTime <= endTime) {
    const formattedTime = currentTime.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
    timeSlots.push(formattedTime);
    currentTime.setMinutes(currentTime.getMinutes() + intervalMinutes);
  }

  return timeSlots;
}
