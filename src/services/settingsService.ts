import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

export interface FunnelConfig {
  promoHeadline: string;
  promoSubheading: string;
  promoCopy?: string;
  suppliersLandingPageUrl: string;
  pdfTitle: string;
  pdfFileName: string;
  pdfFileSize?: string;
  pdfDownloadUrl?: string; // base64 data url or external link
  updatedAt?: string;
}

export const DEFAULT_FUNNEL_CONFIG: FunnelConfig = {
  promoHeadline: "READY TO FIND MORE SUPPLIERS FOR YOUR BUSINESS?",
  promoSubheading: "Go beyond the ten free suppliers. Get access to our extensive collection of 5,000+ Chinese manufacturers and wholesalers across multiple product categories.",
  promoCopy: "Connect directly with verified Chinese factories, eliminate middleman markups, and source high-profit products with confidence across 35+ high-demand product categories.",
  suppliersLandingPageUrl: "https://hendoh.com/ultimate-suppliers-vault?ref=thank-you",
  pdfTitle: "10 Free Chinese Suppliers Directory",
  pdfFileName: "10_Free_Chinese_Suppliers_Hendoh.pdf",
  pdfFileSize: "Verified PDF Guide",
  pdfDownloadUrl: "",
};

const SETTINGS_COLLECTION = 'settings';
const FUNNEL_CONFIG_DOC_ID = 'funnelConfig';

/**
 * Loads current funnel settings from Firestore, or returns defaults if not yet customized.
 */
export async function getFunnelConfig(): Promise<FunnelConfig> {
  const path = `${SETTINGS_COLLECTION}/${FUNNEL_CONFIG_DOC_ID}`;
  try {
    const docRef = doc(db, SETTINGS_COLLECTION, FUNNEL_CONFIG_DOC_ID);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { ...DEFAULT_FUNNEL_CONFIG, ...(docSnap.data() as FunnelConfig) };
    }
    return DEFAULT_FUNNEL_CONFIG;
  } catch (error) {
    console.warn("Could not read settings from Firestore, using default config:", error);
    return DEFAULT_FUNNEL_CONFIG;
  }
}

/**
 * Saves updated funnel settings (Admin only).
 */
export async function saveFunnelConfig(config: FunnelConfig): Promise<void> {
  const path = `${SETTINGS_COLLECTION}/${FUNNEL_CONFIG_DOC_ID}`;
  try {
    const docRef = doc(db, SETTINGS_COLLECTION, FUNNEL_CONFIG_DOC_ID);
    const payload: FunnelConfig = {
      promoHeadline: config.promoHeadline.trim(),
      promoSubheading: config.promoSubheading.trim(),
      promoCopy: (config.promoCopy || '').trim(),
      suppliersLandingPageUrl: config.suppliersLandingPageUrl.trim(),
      pdfTitle: config.pdfTitle.trim(),
      pdfFileName: config.pdfFileName.trim(),
      pdfFileSize: config.pdfFileSize || 'Custom Uploaded PDF',
      pdfDownloadUrl: config.pdfDownloadUrl || '',
      updatedAt: new Date().toISOString(),
    };
    await setDoc(docRef, payload, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
