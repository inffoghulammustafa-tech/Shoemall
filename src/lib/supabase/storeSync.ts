import { supabase } from './client';
import type { OrderDetails, ServiceBooking, ContactInquiry } from '../../types';

export async function syncOrderToSupabase(order: OrderDetails): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('orders').upsert(
      {
        order_id: order.orderId,
        customer_name: order.customerName,
        email: order.email,
        phone: order.phone,
        address: order.address,
        city: order.city,
        country: order.country,
        order_mode: order.orderMode || 'delivery',
        pickup_outlet: order.pickupOutlet || null,
        payment_method: order.paymentMethod,
        currency: order.currency,
        items: order.items,
        subtotal: order.subtotal,
        shipping: order.shipping,
        total: order.total,
        status_stage: order.statusStage ?? 1,
        order_date: order.date,
      },
      { onConflict: 'order_id' }
    );
  } catch {
    // Gracefully fall back to local storage if Supabase table is not yet provisioned
  }
}

export async function syncOrderStageToSupabase(
  orderId: string,
  stage: 0 | 1 | 2 | 3
): Promise<void> {
  if (!supabase) return;
  try {
    await supabase
      .from('orders')
      .update({ status_stage: stage })
      .eq('order_id', orderId);
  } catch {
    // Safe fallback
  }
}

export async function syncBookingToSupabase(booking: ServiceBooking): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('service_bookings').upsert(
      {
        booking_id: booking.id,
        service_name: booking.serviceName,
        customer_name: booking.customerName,
        customer_phone: booking.customerPhone,
        notes: booking.notes,
        status: booking.status,
        created_at_label: booking.createdAt,
      },
      { onConflict: 'booking_id' }
    );
  } catch {
    // Safe fallback
  }
}

export async function syncBookingStatusToSupabase(
  bookingId: string,
  status: 'Pending' | 'Completed'
): Promise<void> {
  if (!supabase) return;
  try {
    await supabase
      .from('service_bookings')
      .update({ status })
      .eq('booking_id', bookingId);
  } catch {
    // Safe fallback
  }
}

export async function syncInquiryToSupabase(inquiry: ContactInquiry): Promise<void> {
  if (!supabase) return;
  try {
    await supabase.from('contact_inquiries').upsert(
      {
        inquiry_id: inquiry.id,
        name: inquiry.name,
        email: inquiry.email,
        phone: inquiry.phone,
        category: inquiry.category,
        message: inquiry.message,
        status: inquiry.status,
        created_at_label: inquiry.createdAt,
      },
      { onConflict: 'inquiry_id' }
    );
  } catch {
    // Safe fallback
  }
}

export async function syncInquiryStatusToSupabase(
  inquiryId: string,
  status: 'New' | 'Resolved'
): Promise<void> {
  if (!supabase) return;
  try {
    await supabase
      .from('contact_inquiries')
      .update({ status })
      .eq('inquiry_id', inquiryId);
  } catch {
    // Safe fallback
  }
}
