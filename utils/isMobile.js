export const isMobileFun = () => {
  const isMobile = ref(false);
  onMounted(() => {
    if (typeof window !== "undefined") {
      isMobile.value = window.innerWidth <= 950;
      window.addEventListener("resize", handleWindowResize);
    }
  });

  const handleWindowResize = () => {
    isMobile.value = window.innerWidth <= 950;
  };

  return isMobile;
};