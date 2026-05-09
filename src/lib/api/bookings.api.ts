import { apiClient } from './client';

export interface Booking {
  id: string;
  service_id: string;
  service_title: string;
  service_cover_url: string | null;
  company_name: string;
  scheduled_date: string;
  scheduled_time: string;
  status: 'pending' | 'accepted' | 'completed' | 'cancelled' | 'declined';
  notes?: string;
  conversation_id?: string;
  created_at: string;
}

export interface BookingDetail extends Booking {
  company_id: string;
  company_logo_url: string | null;
}

export async function getMyBookings(): Promise<Booking[]> {
  const { data } = await apiClient.get<Booking[]>('/bookings/me');
  return Array.isArray(data) ? data : [];
}

export async function getBookingById(id: string): Promise<BookingDetail | null> {
  try {
    const { data } = await apiClient.get<BookingDetail>(`/bookings/${id}`);
    return data;
  } catch {
    return null;
  }
}

export async function cancelBooking(id: string): Promise<void> {
  await apiClient.patch(`/bookings/${id}/status`, { status: 'cancelled' });
}

export interface AvailabilitySlot {
  startsAt: string;
  endsAt: string;
  status: 'available' | 'booked' | 'held' | 'disabled';
  reason?: string;
}

export async function getServiceAvailability(
  serviceId: string,
  date: string,
): Promise<AvailabilitySlot[]> {
  const { data } = await apiClient.get<AvailabilitySlot[]>(
    `/services/${serviceId}/availability`,
    { params: { date } },
  );
  return Array.isArray(data) ? data : [];
}

export interface CreateBookingPayload {
  serviceId: string;
  scheduledAt: string;
  notes?: string;
}

export interface CreatedBooking {
  id: string;
  serviceId: string;
  clientUserId: string;
  companyId: string;
  scheduledAt: string;
  status: 'pending' | 'accepted' | 'completed' | 'cancelled' | 'declined';
  notes?: string | null;
  conversationId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function createBooking(payload: CreateBookingPayload): Promise<CreatedBooking> {
  const { data } = await apiClient.post<CreatedBooking>('/bookings', payload);
  return data;
}
