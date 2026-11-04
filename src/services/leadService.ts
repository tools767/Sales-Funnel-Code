import { 
  collection, 
  doc, 
  setDoc, 
  getDocs, 
  query, 
  orderBy, 
  onSnapshot, 
  deleteDoc,
  Unsubscribe 
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export interface Lead {
  id?: string;
  fullName: string;
  email: string;
  phone: string;
  createdAt: string;
  source?: string;
}

const LEADS_COLLECTION = 'leads';

// Session cache to prevent rapid accidental duplicate form submissions
const RECENT_SUBMISSION_KEY = 'hendoh_recent_submissions';

export function getRecentlySubmittedEmails(): string[] {
  try {
    const raw = sessionStorage.getItem(RECENT_SUBMISSION_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function recordRecentSubmission(email: string): void {
  try {
    const list = getRecentlySubmittedEmails();
    if (!list.includes(email.toLowerCase().trim())) {
      list.push(email.toLowerCase().trim());
      sessionStorage.setItem(RECENT_SUBMISSION_KEY, JSON.stringify(list));
    }
  } catch {
    // Ignore session storage errors
  }
}

export function isRecentSubmission(email: string): boolean {
  const list = getRecentlySubmittedEmails();
  return list.includes(email.toLowerCase().trim());
}

/**
 * Creates and saves a new lead into Firestore.
 * Generates a clean safe document ID based on timestamp and randomized suffix.
 */
export async function submitLead(data: {
  fullName: string;
  email: string;
  phone: string;
  source?: string;
}): Promise<{ leadId: string; isDuplicate: boolean }> {
  const normalizedEmail = data.email.toLowerCase().trim();
  const normalizedName = data.fullName.trim();
  const normalizedPhone = data.phone.trim();

  // Check if submitted within current browsing session
  const alreadySubmittedInSession = isRecentSubmission(normalizedEmail);

  // Generate safe sanitized ID matching ^[a-zA-Z0-9_\-]+$
  const timestamp = Date.now();
  const randomSuffix = Math.random().toString(36).substring(2, 8);
  const cleanEmailTag = normalizedEmail.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 20);
  const leadId = `lead_${timestamp}_${cleanEmailTag}_${randomSuffix}`;

  const path = `${LEADS_COLLECTION}/${leadId}`;

  const payload: Lead = {
    fullName: normalizedName,
    email: normalizedEmail,
    phone: normalizedPhone,
    createdAt: new Date().toISOString(),
    source: data.source || 'direct_landing_page',
  };

  try {
    const docRef = doc(db, LEADS_COLLECTION, leadId);
    await setDoc(docRef, payload);
    recordRecentSubmission(normalizedEmail);
    return { leadId, isDuplicate: alreadySubmittedInSession };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

/**
 * Subscribes to all leads in real time (Admin only).
 */
export function subscribeToLeads(
  onData: (leads: Lead[]) => void,
  onError: (error: unknown) => void
): Unsubscribe {
  const path = LEADS_COLLECTION;
  try {
    const q = query(collection(db, LEADS_COLLECTION), orderBy('createdAt', 'desc'));
    return onSnapshot(
      q,
      (snapshot) => {
        const leads: Lead[] = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...(docSnap.data() as Lead),
        }));
        onData(leads);
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, path);
        onError(error);
      }
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    throw error;
  }
}

/**
 * Delete a lead record (Admin only).
 */
export async function deleteLead(leadId: string): Promise<void> {
  const path = `${LEADS_COLLECTION}/${leadId}`;
  try {
    const docRef = doc(db, LEADS_COLLECTION, leadId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/**
 * Generates and downloads a CSV export file of captured leads.
 */
export function exportLeadsToCsv(leads: Lead[], filename = 'captured_leads_hendoh.csv'): void {
  const headers = ['Full Name', 'Email Address', 'Phone Number', 'Date & Time (UTC)', 'Source'];
  const rows = leads.map((l) => [
    `"${l.fullName.replace(/"/g, '""')}"`,
    `"${l.email.replace(/"/g, '""')}"`,
    `"${l.phone.replace(/"/g, '""')}"`,
    `"${new Date(l.createdAt).toLocaleString()}"`,
    `"${(l.source || 'Direct').replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 1000);
}
