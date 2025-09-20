export const convertErrorMsgHandler = (msg: string | Object): string => {
  if (typeof msg === "string") {
    return msg
  }

  if (typeof msg === "object") {
    return Object.entries(msg)
      .flatMap(([key, value]) => (Array.isArray(value) ? value : [value]))
      .join(" & ");
  }

  return "Invalid Error Message";
};
