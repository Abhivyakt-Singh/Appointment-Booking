import moment from 'moment';

export const useTimePeriodOptions = () => {
  const today = moment();
  const yesterday = moment().subtract(1, 'day');
  const startOfWeek = moment().startOf('isoWeek');
  const endOfWeek = moment().endOf('isoWeek');
  const startOfLastWeek = moment().subtract(1, 'week').startOf('isoWeek');
  const endOfLastWeek = moment().subtract(1, 'week').endOf('isoWeek');
  const startOfLastTwoWeeks = moment().subtract(2, 'weeks').startOf('isoWeek');
  const endOfLastTwoWeeks = moment().subtract(1, 'week').endOf('isoWeek');

  const getTimePeriodOptions = () => {
    const options = [
      `Today, (${today.format('MMM D')})`,
      `Yesterday, (${yesterday.format('MMM D')})`,
      `This Week (${startOfWeek.format('MMM D')} - ${endOfWeek.format('MMM D')})`,
      `Last Week (${startOfLastWeek.format('MMM D')} - ${endOfLastWeek.format('MMM D')})`,
      `Last Two Weeks (${startOfLastTwoWeeks.format('MMM D')} - ${endOfLastTwoWeeks.format('MMM D')})`,
      `Custom Time Period`,
    ];

    for (let i = 0; i < 12; i++) {
      options.push(moment().subtract(i, 'months').format('MMMM YYYY'));
    }

    return options;
  };

  const timePeriodOptions = ref(getTimePeriodOptions());
  const selectedTimePeriod = ref(null);

  const customTimePeriodStart = ref(moment().subtract(1, 'week').startOf('day').format('ddd, MMM D, YYYY'));
  const customTimePeriodEnd = ref(moment().format('ddd, MMM D, YYYY'));

  return {
    timePeriodOptions,
    selectedTimePeriod,
    customTimePeriodStart,
    customTimePeriodEnd,
  };
};