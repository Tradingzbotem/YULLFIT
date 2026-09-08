export type PanelNotificationType = 'coach_message' | 'available_slot' | 'booking_change';

export type PanelNotification = {
  id: string;
  type: PanelNotificationType;
  preview?: string;
  date?: string;
  time?: string;
  href: string;
};
