import { defineStore } from "pinia";
const { getAppointmentDetails } = useAppointment();
export const useServiceStore = defineStore("service", () => {
  const isOpen = ref(false);
  const open = () => (isOpen.value = true);
  const close = () => (isOpen.value = false);
  const data = ref([]);
  const staffId = ref(null);
  const editData = ref([]);
  const dataIds = ref([]);
  const addonsData = ref([]);
  const resourceData = ref([]);
  const addonsIds = ref([]);
  const resourceIds = ref([]);
  const addonsEditData = ref([]);
  const resourceEditData = ref([]);
  const servicesData = ref();
  const servicesCardData = ref([]);
  const quickSaleServiceData = ref();
  const quickSaleServiceCardData = ref([]);
  const nxtServiceStartTime = ref();
  const editServiceIndex = ref(null);
  const totalAmt = ref(0);
  const AppointmentDetails = ref(null);
  const AppointmentDate = ref(new Date());
  const AppointmentStartTime = ref(null);
  const AppointmentEndTime = ref(null);
  const loading = ref(false);

  const previousAddOnId = ref({
    value: null
  });

  const previousResource = ref({
    value: null
  });

  const fetchAppointmentDetails = async (appointment_id) => {
    loading.value = true;
    const res = await getAppointmentDetails({
      appointment_id: appointment_id,
    });
    loading.value = false;
    AppointmentDetails.value = res.data;
  };

  return {
    isOpen,
    open,
    close,
    data,
    staffId,
    editData,
    dataIds,
    addonsData,
    resourceData,
    addonsIds,
    resourceIds,
    addonsEditData,
    resourceEditData,
    servicesData,
    servicesCardData,
    quickSaleServiceData,
    quickSaleServiceCardData,
    nxtServiceStartTime,
    editServiceIndex,
    totalAmt,
    fetchAppointmentDetails,
    AppointmentDetails,
    AppointmentDate,
    AppointmentStartTime,
    AppointmentEndTime,
    loading,
    previousAddOnId,
    previousResource
  };
});
