export const truncateWithThreeDots = (value) => {
  if (value.length > 10) {
    return value.slice(0, 10) + "...";
  } else {
    return value;
  }
};

export const truncateWithThreeDotsArr = (value) => {
  if (value?.length > 0) {
    const updatedArr = value.map((item, index) => {
      if (typeof item?.name === "string") {
        return { ...item, name: truncateWithThreeDots(item.name) };
      } else {
        return item;
      }
    });
    return updatedArr;
  }
  return [];
};