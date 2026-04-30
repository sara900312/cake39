import { useMemo } from 'react';
import { useCakeStoreStatus } from './useCakeStoreStatus';

/**
 * Hook to get store status display information for customers
 * Includes colors, icons, messages, and availability status
 */
export const useStoreStatusDisplay = () => {
  const { isOpen, todaySchedule, isLoading, getTimeUntilClosing, getTimeUntilOpening, getTodayInfo } = useCakeStoreStatus();

  const statusDisplay = useMemo(() => {
    const todayInfo = getTodayInfo();

    if (isOpen) {
      // Store is open - format time display
      const formatTimeArabic = (time) => {
        if (!time) return '';
        const [hour, minute] = time.split(':');
        const hourNum = parseInt(hour);
        const period = hourNum >= 12 ? 'مساءً' : 'صباحاً';
        const displayHour = hourNum > 12 ? hourNum - 12 : hourNum === 0 ? 12 : hourNum;
        return `${displayHour}:${minute} ${period}`;
      };

      return {
        isOpen: true,
        status: 'open',
        statusAr: 'مفتوح',
        mainMessage: 'متجر الكيك مفتوح الآن',
        subtitle: 'نحن هنا لنلبي طلباتك',
        hoursTitle: 'ساعات العمل: يومياً',
        hoursMessage: `${formatTimeArabic(todaySchedule?.open_time)} - ${formatTimeArabic(todaySchedule?.close_time)}`,
        color: '#d946ef', // Pink color
        backgroundColor: '#fce7f3', // Light pink background
        borderColor: '#f472b6', // Pink border
        badgeColor: 'bg-pink-100 text-pink-700',
        icon: '🎂',
        buttonDisabled: false,
        buttonTooltip: null,
      };
    } else {
      // Store is closed
      return {
        isOpen: false,
        status: 'closed',
        statusAr: 'مغلق',
        mainMessage: 'المتجر مغلق حالياً',
        subtitle: '',
        hoursTitle: 'ساعات العمل: يومياً',
        hoursMessage: '09:00 صباحاً - 10:00 مساءً',
        color: '#6b7280', // Gray color
        backgroundColor: '#f3f4f6', // Light gray background
        borderColor: '#d1d5db', // Gray border
        badgeColor: 'bg-gray-100 text-gray-700',
        icon: '⏰',
        buttonDisabled: true,
        buttonTooltip: 'المتجر مغلق حالياً - لا يمكنك الحجز الآن',
      };
    }
  }, [isOpen, todaySchedule, getTimeUntilClosing, getTimeUntilOpening, getTodayInfo]);

  return {
    ...statusDisplay,
    isLoading,
    todaySchedule,
  };
};
