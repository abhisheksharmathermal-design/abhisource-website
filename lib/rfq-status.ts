/** RFQ stages shown on /rfq/status. Keys are stored in the Supabase `inquiries.status` column. */
export const rfqStatuses = [
  { key: 'received', label: 'RFQ received', text: 'We have your RFQ and are reading it.' },
  { key: 'clarifying', label: 'Clarifying details', text: 'We have questions on the specification before sending it to factories. Check your email or WhatsApp.' },
  { key: 'sent_to_factories', label: 'Sent to partner factories', text: 'Your RFQ has gone to suitable partner factories for quotes.' },
  { key: 'quotes_shared', label: 'Quotes shared', text: 'The comparison has been sent to you. The choice of factory is yours.' },
  { key: 'ordered', label: 'Order placed', text: 'You have placed the order with the factory you chose. We are following up production.' },
  { key: 'inspection', label: 'Inspection', text: 'Pre-dispatch inspection is being arranged or is under way.' },
  { key: 'dispatched', label: 'Dispatched', text: 'The material has been dispatched. Dispatch details have been shared with you.' },
  { key: 'closed', label: 'Closed', text: 'This RFQ is closed. Send a new RFQ any time.' },
] as const;

export type RfqStatusKey = (typeof rfqStatuses)[number]['key'];

export const REFERENCE_RE = /^[A-F0-9]{8}$/;
