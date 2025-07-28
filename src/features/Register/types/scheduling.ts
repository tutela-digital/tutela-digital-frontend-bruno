export interface AvailableSlot {
  date_time_end: string;
  date_time_init: string;
  id: string;
  meeting_duration_minutes: number;
  status: string;
}

export interface ScheduleAppointmentPayload {
  user_id: string;
  available_dates_id: AvailableSlot;
}

export interface SchedulingHeaders {
  'user-id': string;
  Authorization: string;
}
