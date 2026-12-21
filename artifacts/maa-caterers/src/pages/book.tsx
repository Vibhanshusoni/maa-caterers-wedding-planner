import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCreateBooking, useListMenuCategories } from '@workspace/api-client-react';
import type { MenuItem } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Check, CheckCircle2, Loader2, FileDown, MessageCircle } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

// ── Utilities ─────────────────────────────────────────────────────────────
function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function todayISO() {
  return new Date().toISOString().split('T')[0];
}

// ── Data ──────────────────────────────────────────────────────────────────
const eventTypes = [
  { value: 'Wedding', en: 'Wedding', hi: '\u0935\u093F\u0935\u093E\u0939' },
  { value: 'Reception', en: 'Reception', hi: '\u0930\u093F\u0938\u0947\u092A\u094D\u0936\u0928' },
  { value: 'Engagement', en: 'Engagement', hi: '\u0938\u0917\u093E\u0908' },
  { value: 'Haldi', en: 'Haldi Ceremony', hi: '\u0939\u0932\u094D\u0926\u0940 \u0938\u092E\u093E\u0930\u094B\u0939' },
  { value: 'Mehendi', en: 'Mehendi', hi: '\u092E\u0947\u0939\u0902\u0926\u0940' },
  { value: 'Sangeet', en: 'Sangeet', hi: '\u0938\u0902\u0917\u0940\u0924' },
  { value: 'Mandap', en: 'Mandap/Marriage', hi: '\u092E\u0902\u0921\u092A/\u0935\u093F\u0935\u093E\u0939' },
  { value: 'Tilak', en: 'Tilak Ceremony', hi: '\u0924\u093F\u0932\u0915 \u0938\u092E\u093E\u0930\u094B\u0939' },
  { value: 'Ring', en: 'Ring Ceremony', hi: '\u0930\u093F\u0902\u0917 \u0938\u092E\u093E\u0930\u094B\u0939' },
  { value: 'Nikah', en: 'Nikah', hi: '\u0928\u093F\u0915\u093E\u0939' },
  { value: 'Walima', en: 'Walima', hi: '\u0935\u0932\u0940\u092E\u093E' },
  { value: 'Anniversary', en: 'Anniversary', hi: '\u0938\u093E\u0932\u0917\u093F\u0930\u0939' },
  { value: 'Birthday', en: 'Birthday Party', hi: '\u091C\u0928\u094D\u092E\u0926\u093F\u0928 \u092A\u093E\u0930\u094D\u091F\u0940' },
  { value: 'BabyShower', en: 'Baby Shower', hi: '\u0917\u094B\u0926\u092D\u0930\u093E\u0908' },
  { value: 'Naming', en: 'Naming Ceremony', hi: '\u0928\u093E\u092E\u0915\u0930\u0923 \u0938\u092E\u093E\u0930\u094B\u0939' },
  { value: 'Mundan', en: 'Mundan Ceremony', hi: '\u092E\u0941\u0902\u0921\u0928 \u0938\u092E\u093E\u0930\u094B\u0939' },
  { value: 'Upanayan', en: 'Upanayan', hi: '\u0909\u092A\u0928\u092F\u0928' },
  { value: 'Housewarming', en: 'Housewarming', hi: '\u0917\u0943\u0939 \u092A\u094D\u0930\u0935\u0947\u0936' },
  { value: 'Satyanarayan', en: 'Satyanarayan Katha', hi: '\u0938\u0924\u094D\u092F\u0928\u093E\u0930\u093E\u092F\u0923 \u0915\u0925\u093E' },
  { value: 'Puja', en: 'Puja/Havan', hi: '\u092A\u0942\u091C\u093E/\u0939\u0935\u0928' },
  { value: 'Jagran', en: 'Jagran', hi: '\u091C\u093E\u0917\u0930\u0923' },
  { value: 'Bhandara', en: 'Bhandara', hi: '\u092D\u0902\u0921\u093E\u0930\u093E' },
  { value: 'Corporate', en: 'Corporate Event', hi: '\u0915\u0949\u0930\u094D\u092A\u094B\u0930\u0947\u091F \u0907\u0935\u0947\u0902\u091F' },
  { value: 'OfficeParty', en: 'Office Party', hi: '\u0911\u092B\u093F\u0938 \u092A\u093E\u0930\u094D\u091F\u0940' },
  { value: 'Conference', en: 'Conference', hi: '\u0938\u092E\u094D\u092E\u0947\u0932\u0928' },
  { value: 'Seminar', en: 'Seminar', hi: '\u0938\u0947\u092E\u093F\u0928\u093E\u0930' },
  { value: 'Training', en: 'Training', hi: '\u092A\u094D\u0930\u0936\u093F\u0915\u094D\u0937\u0923' },
  { value: 'School', en: 'School Function', hi: '\u0935\u093F\u0926\u094D\u092F\u093E\u0932\u092F \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E' },
  { value: 'College', en: 'College Event', hi: '\u0915\u0949\u0932\u0947\u091C \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E' },
  { value: 'Farewell', en: 'Farewell', hi: '\u0935\u093F\u0926\u093E\u0908' },
  { value: 'Freshers', en: 'Freshers Party', hi: '\u092B\u094D\u0930\u0947\u0936\u0930\u094D\u0938 \u092A\u093E\u0930\u094D\u091F\u0940' },
  { value: 'FamilyGathering', en: 'Family Gathering', hi: '\u092A\u0930\u093F\u0935\u093E\u0930 \u092E\u093F\u0932\u0928' },
  { value: 'Kitty', en: 'Kitty Party', hi: '\u0915\u093F\u091F\u094D\u091F\u0940 \u092A\u093E\u0930\u094D\u091F\u0940' },
  { value: 'Festivals', en: 'Festival Event', hi: '\u0924\u094D\u092F\u094B\u0939\u093E\u0930 \u0906\u092F\u094B\u091C\u0928' },
  { value: 'Elections', en: 'Election Event', hi: '\u091A\u0941\u0928\u093E\u0935 \u0906\u092F\u094B\u091C\u0928' },
  { value: 'Community', en: 'Community Event', hi: '\u0938\u093E\u092E\u0941\u0926\u093E\u092F\u093F\u0915 \u0906\u092F\u094B\u091C\u0928' },
  { value: 'Charity', en: 'Charity Event', hi: '\u0926\u093E\u0928 \u0906\u092F\u094B\u091C\u0928' },
  { value: 'Sports', en: 'Sports Event', hi: '\u0916\u0947\u0932 \u0906\u092F\u094B\u091C\u0928' },
  { value: 'ProductLaunch', en: 'Product Launch', hi: '\u0909\u0924\u094D\u092A\u093E\u0926 \u092A\u094D\u0930\u0915\u094D\u0937\u0947\u092A\u0923' },
  { value: 'Exhibition', en: 'Exhibition', hi: '\u092A\u094D\u0930\u0926\u0930\u094D\u0936\u0928\u0940' },
  { value: 'TradeFair', en: 'Trade Fair', hi: '\u0935\u094D\u092F\u093E\u092A\u093E\u0930 \u092E\u0947\u0932\u093E' },
  { value: 'Inauguration', en: 'Inauguration', hi: '\u0909\u0926\u094D\u0918\u093E\u091F\u0928' },
  { value: 'StoreOpening', en: 'Store Opening', hi: '\u0926\u0941\u0915\u093E\u0928 \u0909\u0926\u094D\u0918\u093E\u091F\u0928' },
  { value: 'GroundBreaking', en: 'Ground Breaking', hi: '\u092D\u0942\u092E\u093F \u092A\u0942\u091C\u0928' },
  { value: 'ThirdDay', en: '3rd Day Ceremony', hi: '\u0924\u0940\u091C \u0938\u092E\u093E\u0930\u094B\u0939' },
  { value: 'TenthDay', en: '10th Day Ceremony', hi: '\u0926\u0938\u0935\u0940\u0902 \u0924\u093F\u0925\u093F \u0938\u092E\u093E\u0930\u094B\u0939' },
  { value: 'ThirteenthDay', en: '13th Day Ceremony', hi: '\u0924\u0947\u0930\u0939\u0935\u0940\u0902 \u0938\u092E\u093E\u0930\u094B\u0939' },
  { value: 'Shradh', en: 'Shradh', hi: '\u0936\u094D\u0930\u093E\u0927' },
  { value: 'Prayer', en: 'Prayer Meeting', hi: '\u092A\u094D\u0930\u093E\u0930\u094D\u0925\u0928\u093E \u0938\u092D\u093E' },
  { value: 'Funeral', en: 'Funeral', hi: '\u0905\u0902\u0924\u093F\u092E \u0938\u0902\u0938\u094D\u0915\u093E\u0930' },
  { value: 'Memorial', en: 'Memorial', hi: '\u0938\u094D\u092E\u0943\u0924\u093F \u0915\u093E\u0930\u094D\u092F\u0915\u094D\u0930\u092E' },
  { value: 'Other', en: 'Other', hi: '\u0905\u0928\u094D\u092F' },
];

const eventTimes = [
  { value: 'morning', key: 'book.time.morning' },
  { value: 'afternoon', key: 'book.time.afternoon' },
  { value: 'evening', key: 'book.time.evening' },
  { value: 'night', key: 'book.time.night' },
  { value: 'fullday', key: 'book.time.fullday' },
];

const cateringTypes = [
  { value: 'veg', key: 'book.catering.veg' },
  { value: 'jain', key: 'book.catering.jain' },
  { value: 'satvik', key: 'book.catering.satvik' },
];

const venueTypes = [
  { value: 'home', key: 'book.venue.home' },
  { value: 'banquet', key: 'book.venue.banquet' },
  { value: 'garden', key: 'book.venue.garden' },
  { value: 'hotel', key: 'book.venue.hotel' },
  { value: 'farm', key: 'book.venue.farm' },
  { value: 'temple', key: 'book.venue.temple' },
  { value: 'ground', key: 'book.venue.ground' },
  { value: 'community', key: 'book.venue.community' },
  { value: 'office', key: 'book.venue.office' },
  { value: 'school', key: 'book.venue.school' },
  { value: 'college', key: 'book.venue.college' },
  { value: 'other', key: 'book.venue.other' },
];

const foodPrefList = [
  { value: 'veg', key: 'book.food.veg' },
  { value: 'jain', key: 'book.food.jain' },
  { value: 'satvik', key: 'book.food.satvik' },
];

const svcList = [
  { value: 'decoration', key: 'book.svc.decoration' },
  { value: 'tent', key: 'book.svc.tent' },
  { value: 'lighting', key: 'book.svc.lighting' },
  { value: 'stage', key: 'book.svc.stage' },
  { value: 'sound', key: 'book.svc.sound' },
  { value: 'dj', key: 'book.svc.dj' },
  { value: 'band', key: 'book.svc.band' },
  { value: 'photo', key: 'book.svc.photo' },
  { value: 'video', key: 'book.svc.video' },
  { value: 'drone', key: 'book.svc.drone' },
  { value: 'flower', key: 'book.svc.flower' },
  { value: 'balloon', key: 'book.svc.balloon' },
  { value: 'welcome', key: 'book.svc.welcome' },
  { value: 'fireworks', key: 'book.svc.fireworks' },
  { value: 'generator', key: 'book.svc.generator' },
  { value: 'waterTanker', key: 'book.svc.waterTanker' },
  { value: 'waterCamper', key: 'book.svc.waterCamper' },
  { value: 'roWater', key: 'book.svc.roWater' },
  { value: 'coolers', key: 'book.svc.coolers' },
  { value: 'tables', key: 'book.svc.tables' },
  { value: 'chairs', key: 'book.svc.chairs' },
  { value: 'sofa', key: 'book.svc.sofa' },
  { value: 'dining', key: 'book.svc.dining' },
  { value: 'buffet', key: 'book.svc.buffet' },
  { value: 'liveCounters', key: 'book.svc.liveCounters' },
  { value: 'sweet', key: 'book.svc.sweet' },
  { value: 'tea', key: 'book.svc.tea' },
  { value: 'coffee', key: 'book.svc.coffee' },
  { value: 'mocktail', key: 'book.svc.mocktail' },
  { value: 'paan', key: 'book.svc.paan' },
  { value: 'icecream', key: 'book.svc.icecream' },
  { value: 'chocolate', key: 'book.svc.chocolate' },
  { value: 'gifts', key: 'book.svc.gifts' },
  { value: 'pandit', key: 'book.svc.pandit' },
  { value: 'anchor', key: 'book.svc.anchor' },
  { value: 'security', key: 'book.svc.security' },
  { value: 'parking', key: 'book.svc.parking' },
  { value: 'housekeeping', key: 'book.svc.housekeeping' },
  { value: 'cleaning', key: 'book.svc.cleaning' },
  { value: 'waiters', key: 'book.svc.waiters' },
  { value: 'serving', key: 'book.svc.serving' },
  { value: 'chef', key: 'book.svc.chef' },
  { value: 'gas', key: 'book.svc.gas' },
  { value: 'cooking', key: 'book.svc.cooking' },
  { value: 'utensils', key: 'book.svc.utensils' },
  { value: 'disposable', key: 'book.svc.disposable' },
  { value: 'glassware', key: 'book.svc.glassware' },
  { value: 'handwash', key: 'book.svc.handwash' },
  { value: 'washbasin', key: 'book.svc.washbasin' },
  { value: 'toilets', key: 'book.svc.toilets' },
  { value: 'genBackup', key: 'book.svc.genBackup' },
  { value: 'powerBackup', key: 'book.svc.powerBackup' },
  { value: 'invitation', key: 'book.svc.invitation' },
  { value: 'led', key: 'book.svc.led' },
  { value: 'projector', key: 'book.svc.projector' },
  { value: 'canopy', key: 'book.svc.canopy' },
  { value: 'carDeco', key: 'book.svc.carDeco' },
  { value: 'brideEntry', key: 'book.svc.brideEntry' },
  { value: 'groomEntry', key: 'book.svc.groomEntry' },
  { value: 'horse', key: 'book.svc.horse' },
  { value: 'baggi', key: 'book.svc.baggi' },
  { value: 'other', key: 'book.svc.other' },
];

// ── Step validators ───────────────────────────────────────────────────────
function validateMobile(m: string) { return /^[6-9]\d{9}$/.test(m); }
function validateEmail(e: string) { return !e || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function validateGuestCount(n: string) {
  const v = parseInt(n, 10);
  return !isNaN(v) && v >= 10 && v <= 50000;
}
function validatePincode(p: string) { return !p || /^\d{6}$/.test(p); }
function isFutureDate(d: string) {
  if (!d) return false;
  const today = new Date(); today.setHours(0,0,0,0);
  const sel = new Date(d); sel.setHours(0,0,0,0);
  return sel >= today;
}

type EventDraft = {
  functionType: string; eventName: string; eventDate: string; eventTime: string;
  cateringType: string; venueType: string; venueTypeOther: string; venueName: string;
  venueAddress: string; pincode: string; city: string; guestCount: string;
  budgetRange: string; foodPreferences: string[]; additionalServices: string[];
  additionalServicesOther: string; specialRequirements: string; additionalNotes: string;
  selectedItems: Record<number, MenuItem[]>;
};

const emptyEvent = (saved?: Partial<EventDraft>): EventDraft => ({
  functionType: saved?.functionType ?? '', eventName: saved?.eventName ?? '',
  eventDate: saved?.eventDate ?? '', eventTime: saved?.eventTime ?? '',
  cateringType: saved?.cateringType ?? '', venueType: saved?.venueType ?? '',
  venueTypeOther: saved?.venueTypeOther ?? '', venueName: saved?.venueName ?? '',
  venueAddress: saved?.venueAddress ?? '', pincode: saved?.pincode ?? '',
  city: saved?.city ?? 'Jabalpur', guestCount: saved?.guestCount ?? '',
  budgetRange: saved?.budgetRange ?? '', foodPreferences: saved?.foodPreferences ?? [],
  additionalServices: saved?.additionalServices ?? [],
  additionalServicesOther: saved?.additionalServicesOther ?? '',
  specialRequirements: saved?.specialRequirements ?? '',
  additionalNotes: saved?.additionalNotes ?? '', selectedItems: saved?.selectedItems ?? {},
});

export default function Book() {
  const { selectedItems, totalItems, clearCart, replaceCart } = useCart();
  const { t, language } = useLanguage();
  const lang = language as 'en' | 'hi';
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createBooking = useCreateBooking();

  const { data: categories = [] } = useListMenuCategories();
  const catMap = React.useMemo(() => {
    const m: Record<number, { nameEn: string; nameHi: string }> = {};
    categories.forEach((c: any) => { m[c.id] = { nameEn: c.nameEn, nameHi: c.nameHi }; });
    return m;
  }, [categories]);

  // Persist form progress across menu navigation using sessionStorage
  const STORAGE_KEY = 'maa-booking-form';
  const saved = typeof window !== 'undefined' ? sessionStorage.getItem(STORAGE_KEY) : null;
  const savedState = saved ? JSON.parse(saved) : null;

  const returnedFromMenu =
    typeof window !== 'undefined' &&
    sessionStorage.getItem('maa-booking-return-from-menu') === '1';
  if (returnedFromMenu && typeof window !== 'undefined') {
    sessionStorage.removeItem('maa-booking-return-from-menu');
  }
  const initialStep =
    returnedFromMenu && savedState?.step && savedState.step >= 1 && savedState.step <= 4
      ? savedState.step
      : 1;

  const [step, setStep] = useState<number>(initialStep);
  const isFirstStepRender = useRef(true);
  useEffect(() => {
    if (isFirstStepRender.current) {
      isFirstStepRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [waSameAsMobile, setWaSameAsMobile] = useState<boolean>(savedState?.waSameAsMobile ?? true);
  const [savedEvents, setSavedEvents] = useState<EventDraft[]>(savedState?.savedEvents ?? []);

  const [formData, setFormData] = useState({
    customerName: savedState?.formData?.customerName ?? '',
    mobile:       savedState?.formData?.mobile ?? '',
    whatsapp:     savedState?.formData?.whatsapp ?? '',
    email:        savedState?.formData?.email ?? '',
    functionType: savedState?.formData?.functionType ?? '',
    eventName:    savedState?.formData?.eventName ?? '',
    eventDate:    savedState?.formData?.eventDate ?? '',
    eventTime:    savedState?.formData?.eventTime ?? '',
    cateringType: savedState?.formData?.cateringType ?? '',
    venueType:    savedState?.formData?.venueType ?? '',
    venueTypeOther: savedState?.formData?.venueTypeOther ?? '',
    venueName:    savedState?.formData?.venueName ?? '',
    venueAddress: savedState?.formData?.venueAddress ?? '',
    pincode:      savedState?.formData?.pincode ?? '',
    city:         savedState?.formData?.city ?? 'Jabalpur',
    guestCount:   savedState?.formData?.guestCount ?? '',
    budgetRange:  savedState?.formData?.budgetRange ?? '',
    foodPreferences: savedState?.formData?.foodPreferences ?? [] as string[],
    additionalServices: savedState?.formData?.additionalServices ?? [] as string[],
    additionalServicesOther: savedState?.formData?.additionalServicesOther ?? '',
    specialRequirements: savedState?.formData?.specialRequirements ?? '',
    additionalNotes: savedState?.formData?.additionalNotes ?? '',
    preferredContactTime: savedState?.formData?.preferredContactTime ?? '',
  });

  const [bookingRef, setBookingRef] = useState('');
  const [pdfLoading, setPdfLoading] = useState<'en' | 'hi' | null>(null);

  const currentEvent = (): EventDraft => ({ ...formData, selectedItems });
  const allEvents = () => [...savedEvents, currentEvent()];

  useEffect(() => {
    if (step >= 5) return;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step, formData, waSameAsMobile, savedEvents }));
  }, [step, formData, waSameAsMobile, savedEvents, selectedItems]);

  useEffect(() => {
    if (waSameAsMobile) {
      setFormData(prev => ({ ...prev, whatsapp: prev.mobile }));
    }
  }, [waSameAsMobile, formData.mobile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => { const n = { ...prev }; delete n[name]; return n; });
  };

  const toggleCheckbox = (name: string, value: string, list: string[]) => {
    const exists = list.includes(value);
    const next = exists ? list.filter(v => v !== value) : [...list, value];
    setFormData(prev => ({ ...prev, [name]: next }));
  };

  // ── Validation per step ─────────────────────────────────────────────────
  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!formData.customerName.trim()) e.customerName = t('book.fullName');
    if (!validateMobile(formData.mobile)) e.mobile = t('book.mobileErr');
    if (!validateEmail(formData.email)) e.email = t('book.emailErr');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Record<string, string> = {};
    if (!formData.functionType) e.functionType = t('book.functionType');
    if (formData.functionType === 'Other' && !formData.eventName.trim()) e.eventName = t('book.eventName');
    if (!isFutureDate(formData.eventDate)) e.eventDate = t('book.dateErr');
    if (!validateGuestCount(formData.guestCount)) e.guestCount = t('book.guestErr');
    if (!validatePincode(formData.pincode)) e.pincode = t('book.pincodeErr');
    if (formData.venueType === 'other' && !formData.venueTypeOther.trim()) e.venueTypeOther = t('book.venueTypeOther');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep3 = () => {
    const e: Record<string, string> = {};
    if (totalItems === 0) e.menu = t('book.reviewNote');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const nextStep = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
    else if (step === 3 && validateStep3()) setStep(4);
  };

  const saveEventAndAddAnother = () => {
    if (!validateStep3()) return;
    setSavedEvents(prev => [...prev, currentEvent()]);
    setFormData(prev => ({
      ...prev, functionType: '', eventName: '', eventDate: '', eventTime: '',
      cateringType: '', venueType: '', venueTypeOther: '', venueName: '',
      venueAddress: '', pincode: '', guestCount: '', budgetRange: '',
      foodPreferences: [], additionalServices: [], additionalServicesOther: '',
      specialRequirements: '', additionalNotes: '',
    }));
    clearCart();
    setErrors({});
    setStep(2);
  };

  // ── Submit ──────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    try {
      const formattedMenu: Record<string, string[]> = {};
      Object.entries(selectedItems).forEach(([catId, items]) => {
        formattedMenu[catId] = (items as any[]).map((i: any) => i.nameEn);
      });
      const events = allEvents().map(event => {
        const menu: Record<string, string[]> = {};
        Object.entries(event.selectedItems).forEach(([catId, items]) => {
          menu[catId] = items.map(item => item.nameEn);
        });
        const { selectedItems: _selectedItems, ...details } = event;
        return { ...details, guestCount: parseInt(event.guestCount, 10), selectedMenu: menu };
      });
      const payload = {
        ...formData,
        guestCount: parseInt(formData.guestCount, 10),
        selectedMenu: formattedMenu,
        events,
      };
      const result = await createBooking.mutateAsync({ data: payload });
      setBookingRef(result.refNumber);
      setStep(5);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      toast({ title: t('book.error.title'), description: t('book.error.desc'), variant: 'destructive' });
    }
  };

  const buildMenuLines = (pdfLang: 'en' | 'hi', draft?: EventDraft) =>
    Object.entries(draft?.selectedItems ?? selectedItems)
      .filter(([, items]) => items.length > 0)
      .map(([catId, items]) => {
        const cat = catMap[Number(catId)];
        const catName = cat ? (pdfLang === 'hi' ? cat.nameHi : cat.nameEn) : `Category ${catId}`;
        return { catName, itemNames: (items as any[]).map((i: any) => pdfLang === 'hi' ? i.nameHi : i.nameEn) };
      });

  // ── PDF label maps (hardcoded — independent of site language) ──────────
  const enLabels: Record<string, string> = {
    'book.time.morning': 'Morning', 'book.time.afternoon': 'Afternoon',
    'book.time.evening': 'Evening', 'book.time.night': 'Night',
    'book.time.fullday': 'Full Day',
    'book.catering.veg': 'Veg', 'book.catering.jain': 'Jain Food',
    'book.catering.satvik': 'Satvik Food',
    'book.venue.home': 'Home', 'book.venue.banquet': 'Banquet Hall',
    'book.venue.garden': 'Marriage Garden', 'book.venue.hotel': 'Hotel',
    'book.venue.farm': 'Farm House', 'book.venue.temple': 'Temple',
    'book.venue.ground': 'Open Ground', 'book.venue.community': 'Community Hall',
    'book.venue.office': 'Office', 'book.venue.school': 'School',
    'book.venue.college': 'College', 'book.venue.other': 'Other',
    'book.food.veg': 'Pure Vegetarian', 'book.food.jain': 'Jain Food',
    'book.food.satvik': 'Satvik Bhojan',
    'book.svc.decoration': 'Decoration', 'book.svc.tent': 'Tent House',
    'book.svc.lighting': 'Light', 'book.svc.stage': 'Stage',
    'book.svc.sound': 'Sound System', 'book.svc.dj': 'DJ',
    'book.svc.band': 'Live Band', 'book.svc.photo': 'Photography',
    'book.svc.video': 'Videography', 'book.svc.drone': 'Drone Shoot',
    'book.svc.flower': 'Flower Decoration', 'book.svc.balloon': 'Balloon Decoration',
    'book.svc.welcome': 'Welcome Gate', 'book.svc.fireworks': 'Fireworks',
    'book.svc.generator': 'Generator', 'book.svc.waterTanker': 'Water Tanker',
    'book.svc.waterCamper': 'Water Camper', 'book.svc.roWater': 'RO Water',
    'book.svc.coolers': 'Coolers', 'book.svc.tables': 'Tables',
    'book.svc.chairs': 'Chairs', 'book.svc.sofa': 'Sofa',
    'book.svc.dining': 'Dining Setup', 'book.svc.buffet': 'Buffet Setup',
    'book.svc.liveCounters': 'Live Counters', 'book.svc.sweet': 'Sweet Counter',
    'book.svc.tea': 'Tea Stall', 'book.svc.coffee': 'Coffee Stall',
    'book.svc.mocktail': 'Mocktail Counter', 'book.svc.paan': 'Paan Stall',
    'book.svc.other': 'Other',
  };
  const hiLabels: Record<string, string> = {
    'book.time.morning': 'सुबह', 'book.time.afternoon': 'दोपहर',
    'book.time.evening': 'शाम', 'book.time.night': 'रात',
    'book.time.fullday': 'पूरा दिन',
    'book.catering.veg': 'शाकाहारी', 'book.catering.jain': 'जैन भोजन',
    'book.catering.satvik': 'सात्विक भोजन',
    'book.venue.home': 'घर', 'book.venue.banquet': 'बैंक्वेट हॉल',
    'book.venue.garden': 'शादी गार्डन', 'book.venue.hotel': 'होटेल',
    'book.venue.farm': 'फ़ार्म हाउस', 'book.venue.temple': 'मंदिर',
    'book.venue.ground': 'खुला मैदान', 'book.venue.community': 'सामुदायिक हॉल',
    'book.venue.office': 'ऑफ़िस', 'book.venue.school': 'विद्यालय',
    'book.venue.college': 'कॉलेज', 'book.venue.other': 'अन्य',
    'book.food.veg': 'शुद्ध शाकाहारी', 'book.food.jain': 'जैन भोजन',
    'book.food.satvik': 'सात्विक भोजन',
    'book.svc.decoration': 'सजावट', 'book.svc.tent': 'टेंट हाउस',
    'book.svc.lighting': 'लाइट', 'book.svc.stage': 'मंच',
    'book.svc.sound': 'साउंड सिस्टम', 'book.svc.dj': 'DJ',
    'book.svc.band': 'लाइव बैंड', 'book.svc.photo': 'फ़ोटोग्राफी',
    'book.svc.video': 'वीडियोग्राफी', 'book.svc.drone': 'ड्रोन शूट',
    'book.svc.flower': 'फूल सजावट', 'book.svc.balloon': 'गुब्बारा सजावट',
    'book.svc.welcome': 'स्वागत द्वार', 'book.svc.fireworks': 'आतिशबाज़ी',
    'book.svc.generator': 'जनरेटर', 'book.svc.waterTanker': 'पानी टैंकर',
    'book.svc.waterCamper': 'पानी कैंपर', 'book.svc.roWater': 'RO पीने का पानी',
    'book.svc.coolers': 'कूलर', 'book.svc.tables': 'मेज़',
    'book.svc.chairs': 'कुर्सी', 'book.svc.sofa': 'सोफ़ा',
    'book.svc.dining': 'भोजन व्यवस्था', 'book.svc.buffet': 'बुफ़े व्यवस्था',
    'book.svc.liveCounters': 'लाइव काउंटर', 'book.svc.sweet': 'मिठाई काउंटर',
    'book.svc.tea': 'चाय स्टॉल', 'book.svc.coffee': 'कॉफी स्टॉल',
    'book.svc.mocktail': 'मॉकटेल काउंटर', 'book.svc.paan': 'पान स्टॉल',
    'book.svc.other': 'अन्य',
  };

  // ── English PDF ──────────────────────────────────────────────────────────────────────────
  const generateEnglishPDF = () => {
    const doc = new jsPDF();
    const events = allEvents();
    doc.setFillColor(11, 11, 11);
    doc.rect(0, 0, 210, 45, 'F');
    doc.setTextColor(212, 175, 55);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Maa Caterers & Wedding Planner', 105, 18, { align: 'center' });
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(200, 200, 200);
    doc.text('Jabalpur, Madhya Pradesh | +91 8120327181 | +91 8827947091', 105, 27, { align: 'center' });
    doc.text(`Booking Reference: ${bookingRef}`, 105, 35, { align: 'center' });
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Customer Details', 15, 58);
    doc.line(15, 61, 195, 61);
    doc.setFontSize(10);
    const customerDetails = [['Name', formData.customerName], ['Mobile', formData.mobile], ['Email', formData.email || '—'], ['WhatsApp', formData.whatsapp || formData.mobile]];
    customerDetails.forEach(([label, value], i) => {
      const x = i % 2 === 0 ? 15 : 110;
      const y = 70 + Math.floor(i / 2) * 8;
      doc.setFont('helvetica', 'bold'); doc.text(`${label}:`, x, y);
      doc.setFont('helvetica', 'normal'); doc.text(value, x + 22, y);
    });
    events.forEach((event, index) => {
      if (index > 0) doc.addPage();
      let y = index === 0 ? 95 : 25;
      const eventLabel = eventTypes.find(e => e.value === event.functionType)?.en || event.functionType;
      doc.setFontSize(15); doc.setFont('helvetica', 'bold');
      doc.text(`Event ${index + 1}: ${eventLabel}`, 15, y);
      doc.line(15, y + 3, 195, y + 3);
      y += 12;
      const details: [string, string][] = [
        ['Event Name', event.eventName || '—'], ['Event Date', event.eventDate],
        ['Event Time', event.eventTime ? enLabels[`book.time.${event.eventTime}`] || event.eventTime : '—'],
        ['Catering Type', event.cateringType ? enLabels[`book.catering.${event.cateringType}`] || event.cateringType : '—'],
        ['Venue Type', event.venueType ? (enLabels[`book.venue.${event.venueType}`] || event.venueType) + (event.venueType === 'other' ? ` (${event.venueTypeOther})` : '') : '—'],
        ['Venue', event.venueName || '—'], ['Address', event.venueAddress || '—'],
        ['City', event.city], ['Pincode', event.pincode || '—'], ['Guests', event.guestCount],
        ['Budget', event.budgetRange || '—'],
        ['Food Preferences', event.foodPreferences.length ? event.foodPreferences.map(v => enLabels[`book.food.${v}`] || v).join(', ') : '—'],
        ['Additional Services', event.additionalServices.length ? event.additionalServices.map(v => enLabels[`book.svc.${v}`] || v).join(', ') : '—'],
        ['Special Notes', event.specialRequirements || '—'], ['Additional Notes', event.additionalNotes || '—'],
      ];
      doc.setFontSize(10);
      details.forEach(([label, value]) => {
        const lines = doc.splitTextToSize(value, 145);
        if (y + lines.length * 5 > 270) { doc.addPage(); y = 20; }
        doc.setFont('helvetica', 'bold'); doc.text(`${label}:`, 15, y);
        doc.setFont('helvetica', 'normal'); doc.text(lines, 50, y);
        y += Math.max(lines.length * 5, 7);
      });
      const menuLines = buildMenuLines('en', event);
      if (y > 235) { doc.addPage(); y = 20; }
      doc.setFontSize(13); doc.setFont('helvetica', 'bold'); doc.text('Selected Menu', 15, y); doc.line(15, y + 3, 195, y + 3);
      autoTable(doc, {
        startY: y + 6,
        head: [['Category', 'Selected Dishes']],
        body: menuLines.length ? menuLines.map(({ catName, itemNames }) => [catName, itemNames.join('\n')]) : [['—', 'No dishes selected']],
        headStyles: { fillColor: [11, 11, 11], textColor: [212, 175, 55], fontStyle: 'bold' },
        alternateRowStyles: { fillColor: [248, 248, 248] },
        styles: { fontSize: 9, cellPadding: 4 },
        columnStyles: { 0: { cellWidth: 55, fontStyle: 'bold' }, 1: { cellWidth: 130 } },
      });
    });
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      const pageH = doc.internal.pageSize.getHeight();
      doc.setFillColor(11, 11, 11); doc.rect(0, pageH - 12, 210, 12, 'F');
      doc.setTextColor(212, 175, 55); doc.setFontSize(8);
      doc.text('© Maa Caterers & Wedding Planner | Jabalpur', 105, pageH - 4, { align: 'center' });
    }
    doc.save(`Maa_Caterers_Booking_${bookingRef}_EN.pdf`);
  };

  const generateLegacyEnglishPDF = () => {
    const doc = new jsPDF();
    doc.setFillColor(11, 11, 11);
    doc.rect(0, 0, 210, 45, 'F');
    doc.setTextColor(212, 175, 55);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Maa Caterers & Wedding Planner', 105, 18, { align: 'center' });
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(200, 200, 200);
    doc.text('Jabalpur, Madhya Pradesh | +91 8120327181 | +91 8827947091', 105, 27, { align: 'center' });
    doc.text(`Booking Reference: ${bookingRef}`, 105, 35, { align: 'center' });

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Customer Details', 15, 58);
    doc.setDrawColor(212, 175, 55);
    doc.line(15, 61, 195, 61);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const details: [string, string][] = [
      ['Name', formData.customerName],
      ['Mobile', formData.mobile],
      ['Email', formData.email || '—'],
      ['WhatsApp', formData.whatsapp || formData.mobile],
    ];
    details.forEach(([label, value], i) => {
      const x = i % 2 === 0 ? 15 : 110;
      const y = 70 + Math.floor(i / 2) * 8;
      doc.setFont('helvetica', 'bold'); doc.text(`${label}:`, x, y);
      doc.setFont('helvetica', 'normal'); doc.text(value, x + 22, y);
    });

    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Event Details', 15, 95);
    doc.line(15, 98, 195, 98);

    const eventLabel = eventTypes.find(e => e.value === formData.functionType)?.en || formData.functionType;
    const eventDetails: [string, string][] = [
      ['Event Type', eventLabel],
      ['Event Name', formData.eventName || '—'],
      ['Event Date', formData.eventDate],
      ['Event Time', formData.eventTime ? enLabels[`book.time.${formData.eventTime}`] || formData.eventTime : '—'],
      ['Catering Type', formData.cateringType ? enLabels[`book.catering.${formData.cateringType}`] || formData.cateringType : '—'],
      ['Venue Type', formData.venueType ? (enLabels[`book.venue.${formData.venueType}`] || formData.venueType) + (formData.venueType === 'other' ? ` (${formData.venueTypeOther})` : '') : '—'],
      ['Venue', formData.venueName || '—'],
      ['Address', formData.venueAddress || '—'],
      ['City', formData.city],
      ['Pincode', formData.pincode || '—'],
      ['Guests', formData.guestCount.toString()],
      ['Budget', formData.budgetRange || '—'],
      ['Food Preferences', formData.foodPreferences.length > 0 ? formData.foodPreferences.map((v: string) => enLabels[`book.food.${v}`] || v).join(', ') : '—'],
      ['Additional Services', formData.additionalServices.length > 0 ? formData.additionalServices.map((v: string) => enLabels[`book.svc.${v}`] || v).join(', ') + (formData.additionalServices.includes('other') ? ` — ${formData.additionalServicesOther}` : '') : '—'],
      ['Special Notes', formData.specialRequirements || '—'],
      ['Additional Notes', formData.additionalNotes || '—'],
    ];
    doc.setFontSize(10);
    let currentY = 106;
    eventDetails.forEach(([label, value]) => {
      const lines = doc.splitTextToSize(value, 150);
      const h = lines.length * 5;
      if (currentY + h > 270) { doc.addPage(); currentY = 20; }
      doc.setFont('helvetica', 'bold'); doc.text(`${label}:`, 15, currentY);
      doc.setFont('helvetica', 'normal'); doc.text(lines, 50, currentY);
      currentY += Math.max(h, 7);
    });

    const menuLines = buildMenuLines('en');
    if (menuLines.length > 0) {
      if (currentY > 230) { doc.addPage(); currentY = 20; }
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('Selected Menu', 15, currentY);
      doc.line(15, currentY + 3, 195, currentY + 3);
      autoTable(doc, {
        startY: currentY + 6,
        head: [['Category', 'Selected Dishes']],
        body: menuLines.map(({ catName, itemNames }) => [catName, itemNames.join('\n')]),
        headStyles: { fillColor: [11, 11, 11], textColor: [212, 175, 55], fontStyle: 'bold' },
        alternateRowStyles: { fillColor: [248, 248, 248] },
        styles: { fontSize: 9, cellPadding: 4 },
        columnStyles: { 0: { cellWidth: 55, fontStyle: 'bold' }, 1: { cellWidth: 130 } },
      });
    }

    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      const pageH = doc.internal.pageSize.getHeight();
      doc.setFillColor(11, 11, 11);
      doc.rect(0, pageH - 12, 210, 12, 'F');
      doc.setTextColor(212, 175, 55);
      doc.setFontSize(8);
      doc.text('© Maa Caterers & Wedding Planner | Jabalpur', 105, pageH - 4, { align: 'center' });
    }
    doc.save(`Maa_Caterers_Booking_${bookingRef}_EN.pdf`);
  };

  // ── Hindi PDF (print-ready HTML tab) ───────────────────────────────────────────────────────────
  const generateHindiPDF = () => {
    const events = allEvents();
    const eventSections = events.map((event, index) => {
      const menuLines = buildMenuLines('hi', event);
      const eventLabel = eventTypes.find(e => e.value === event.functionType)?.hi || event.functionType;
      const fpLabels = event.foodPreferences.map(v => hiLabels[`book.food.${v}`] || v).join(', ') || '—';
      const svcLabels = event.additionalServices.map(v => hiLabels[`book.svc.${v}`] || v).join(', ') || '—';
      const venueLabel = event.venueType ? (hiLabels[`book.venue.${event.venueType}`] || event.venueType) : '—';
      const menuHTML = menuLines.length
        ? menuLines.map(({ catName, itemNames }) => `<div class="menu-cat"><div class="cat-name">${esc(catName)}</div><ul>${itemNames.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>`).join('')
        : '<p class="empty">कोई व्यंजन नहीं चुना गया।</p>';
      return `<div class="section event"><div class="section-title">आयोजन ${index + 1}: ${esc(eventLabel)}</div>
        <table>
          <tr><td class="lbl">आयोजन का नाम:</td><td>${esc(event.eventName || '—')}</td><td class="lbl">तिथि:</td><td>${esc(event.eventDate)}</td></tr>
          <tr><td class="lbl">समय:</td><td>${esc(event.eventTime ? hiLabels['book.time.' + event.eventTime] || event.eventTime : '—')}</td><td class="lbl">कैटरिंग:</td><td>${esc(event.cateringType ? hiLabels['book.catering.' + event.cateringType] || event.cateringType : '—')}</td></tr>
          <tr><td class="lbl">स्थान प्रकार:</td><td>${esc(venueLabel)}${event.venueType === 'other' ? ` (${esc(event.venueTypeOther)})` : ''}</td><td class="lbl">स्थान का नाम:</td><td>${esc(event.venueName || '—')}</td></tr>
          <tr><td class="lbl">पता:</td><td>${esc(event.venueAddress || '—')}</td><td class="lbl">शहर:</td><td>${esc(event.city)}</td></tr>
          <tr><td class="lbl">पिनकोड:</td><td>${esc(event.pincode || '—')}</td><td class="lbl">अतिथि:</td><td>${esc(event.guestCount)}</td></tr>
          <tr><td class="lbl">बजट:</td><td>${esc(event.budgetRange || '—')}</td><td class="lbl">खाद्य पसंदगी:</td><td>${esc(fpLabels)}</td></tr>
          <tr><td class="lbl">अतिरिक्त सेवाएँ:</td><td>${esc(svcLabels)}</td><td class="lbl">विशेष अनुरोध:</td><td>${esc(event.specialRequirements || '—')}</td></tr>
          <tr><td class="lbl">अतिरिक्त टिप्पणी:</td><td colspan="3">${esc(event.additionalNotes || '—')}</td></tr>
        </table><div class="section-title menu-title">चयनित मेनू</div>${menuHTML}</div>`;
    }).join('');

    const html = `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8"/>
  <title>माँ कैटरर्स — बुकिंग ${esc(bookingRef)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&display=swap" rel="stylesheet"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Noto Sans Devanagari', Arial, sans-serif; font-size: 13px; color: #111; background: #fff; padding: 32px 40px; max-width: 800px; margin: 0 auto; }
    .header { background: #0b0b0b; color: #fff; padding: 20px 24px; border-radius: 6px; text-align: center; margin-bottom: 28px; }
    .header h1 { color: #D4AF37; font-size: 22px; font-weight: 700; margin-bottom: 6px; }
    .header .sub { color: #bbb; font-size: 11px; margin-bottom: 6px; }
    .header .ref { color: #fff; font-size: 12px; }
    .header .ref strong { color: #D4AF37; }
    .section { margin-bottom: 24px; }
    .section-title { font-size: 15px; font-weight: 700; color: #0b0b0b; border-bottom: 2px solid #D4AF37; padding-bottom: 5px; margin-bottom: 14px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    td { padding: 6px 10px; vertical-align: top; }
    tr:nth-child(even) td { background: #f7f7f7; }
    .lbl { font-weight: 600; color: #555; width: 25%; white-space: nowrap; }
    .menu-cat { margin-bottom: 14px; }
    .cat-name { font-weight: 700; color: #a07800; font-size: 13px; margin-bottom: 4px; }
    ul { padding-left: 20px; }
    li { margin-bottom: 3px; font-size: 12px; }
    .empty { color: #888; font-size: 12px; font-style: italic; }
    .footer { margin-top: 32px; padding-top: 12px; border-top: 1px solid #ddd; text-align: center; font-size: 10px; color: #888; }
    .print-btn { display: block; margin: 0 auto 24px; padding: 10px 28px; background: #D4AF37; color: #000; border: none; border-radius: 5px; font-size: 14px; font-family: inherit; font-weight: 700; cursor: pointer; }
    @media print { .print-btn { display: none !important; } body { padding: 16px 24px; } }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">🖨️ PDF सेव करें / प्रिंट करें</button>
  <div class="header">
    <h1>माँ कैटरर्स एंड वेडिंग प्लानर</h1>
    <div class="sub">जबलपुर, मध्य प्रदेश &nbsp;|&nbsp; +91 8120327181 &nbsp;|&nbsp; +91 8827947091</div>
    <div class="ref">बुकिंग संदर्भ क्रमांक: <strong>${esc(bookingRef)}</strong></div>
  </div>

  <div class="section">
    <div class="section-title">ग्राहक विवरण</div>
    <table>
      <tr><td class="lbl">नाम:</td><td>${esc(formData.customerName)}</td><td class="lbl">मोबाइल:</td><td>${esc(formData.mobile)}</td></tr>
      <tr><td class="lbl">ईमेल:</td><td>${esc(formData.email || '—')}</td><td class="lbl">व्हाट्सएप:</td><td>${esc(formData.whatsapp || formData.mobile)}</td></tr>
    </table>
  </div>

   ${eventSections}

  <div class="footer">
    &copy; माँ कैटरर्स एंड वेडिंग प्लानर &nbsp;|&nbsp; जबलपुर, मध्य प्रदेश
  </div>
</body>
</html>`;

    const win = window.open('', '_blank');
    if (!win) {
      alert('पॉप-अप ब्लोक है। कृपया पॉप-अप अनुमति दें और पुनः प्रयास करें।\n(Pop-up blocked — please allow pop-ups and try again.)');
      return;
    }
    win.document.write(html);
    win.document.close();
  };

  // ── WhatsApp ──────────────────────────────────────────────────────────────────────────
  const sendWhatsApp = () => {
    const menuLines = buildMenuLines(lang);
    const eventLabel = eventTypes.find(e => e.value === formData.functionType)?.[lang] || formData.functionType;
    const menuText = menuLines.map(({ catName, itemNames }) => `📋 *${catName}*\n${itemNames.map(n => `  • ${n}`).join('\n')}`).join('\n\n');

    const labelMap = lang === 'hi' ? hiLabels : enLabels;
    const fp = formData.foodPreferences.map((v: string) => labelMap[`book.food.${v}`] || v).join(', ');
    const svcs = formData.additionalServices.map((v: string) => labelMap[`book.svc.${v}`] || v).join(', ');

    const message = lang === 'hi'
      ? `🙏 *\u092e\u093E\u0901 \u0915\u0948\u091F\u0930\u0930\u094D\u0938 - \u092C\u0941\u0915\u093F\u0902\u0917 \u0905\u0928\u0941\u0930\u094B\u0926*\n\n\ud83d\udccc *\u0938\u0902\u0926\u0930\u094D\u092D:* ${bookingRef}\n\n\ud83d\udc64 *\u0917\u094D\u0930\u093E\u0939\u0915 \u0935\u093F\u0935\u0930\u0923*\n\u0928\u093E\u092E: ${formData.customerName}\n\u092E\u094B\u092C\u093E\u0907\u0932: ${formData.mobile}\n\u0908\u092E\u0947\u0932: ${formData.email || '\u2014'}\n\n\ud83c\udf8a *\u0906\u092F\u094B\u091C\u0928 \u0935\u093F\u0935\u0930\u0923*\n\u0906\u092F\u094B\u091C\u0928: ${eventLabel}\n\u0928\u093E\u092E: ${formData.eventName}\n\u0924\u093E\u0930\u0940\u0916: ${formData.eventDate}\n\u0938\u092E\u092F: ${formData.eventTime ? labelMap[`book.time.${formData.eventTime}`] || formData.eventTime : '\u2014'}\n\u0915\u0948\u091F\u0930\u093F\u0902\u0917: ${formData.cateringType ? labelMap[`book.catering.${formData.cateringType}`] || formData.cateringType : '\u2014'}\n\u0938\u094D\u0925\u093E\u0928 \u092A\u094D\u0930\u0915\u093E\u0930: ${formData.venueType ? (labelMap[`book.venue.${formData.venueType}`] || formData.venueType) + (formData.venueType === 'other' ? ` (${formData.venueTypeOther})` : '') : '\u2014'}\n\u0938\u094D\u0925\u093E\u0928: ${formData.venueName || '\u2014'}, ${formData.city}\n\u0905\u0924\u093F\u0925\u093F: ${formData.guestCount}\n\u0916\u093E\u0926\u094D\u092F \u092A\u0938\u0902\u0926\u0917\u0940: ${fp || '\u2014'}\n\u0905\u0924\u093F\u0930\u093F\u0915\u094D\u0924 \u0938\u0947\u0935\u093E\u090F\u0901: ${svcs || '\u2014'}${formData.additionalServices.includes('other') ? ` \u2014 ${formData.additionalServicesOther}` : ''}\n${formData.specialRequirements ? `\u0935\u093F\u0936\u0947\u0937 \u0905\u0928\u0941\u0930\u094B\u0927: ${formData.specialRequirements}` : ''}\n\n\ud83c\udf7d\ufe0f *\u091A\u092F\u0928\u093F\u0924 \u092E\u0947\u0928\u0942 (${totalItems} \u0935\u094D\u092F\u0902\u091C\u0928)*\n${menuText}\n\n\u0927\u0928\u094D\u092F\u0935\u093E\u0926 \ud83d\ude4f`
      : `\ud83d\ude4f *Maa Caterers - Booking Request*\n\n\ud83d\udccc *Reference:* ${bookingRef}\n\n\ud83d\udc64 *Customer Details*\nName: ${formData.customerName}\nMobile: ${formData.mobile}\nEmail: ${formData.email || '\u2014'}\n\n\ud83c\udf8a *Event Details*\nEvent: ${eventLabel}\nName: ${formData.eventName || '\u2014'}\nDate: ${formData.eventDate}\nTime: ${formData.eventTime ? labelMap[`book.time.${formData.eventTime}`] || formData.eventTime : '\u2014'}\nCatering: ${formData.cateringType ? labelMap[`book.catering.${formData.cateringType}`] || formData.cateringType : '\u2014'}\nVenue Type: ${formData.venueType ? (labelMap[`book.venue.${formData.venueType}`] || formData.venueType) + (formData.venueType === 'other' ? ` (${formData.venueTypeOther})` : '') : '\u2014'}\nVenue: ${formData.venueName || '\u2014'}, ${formData.city}\nGuests: ${formData.guestCount}\nFood Prefs: ${fp || '\u2014'}\nServices: ${svcs || '\u2014'}${formData.additionalServices.includes('other') ? ` \u2014 ${formData.additionalServicesOther}` : ''}\n${formData.specialRequirements ? `Special Notes: ${formData.specialRequirements}` : ''}\n\n\ud83c\udf7d\ufe0f *Selected Menu (${totalItems} dishes)*\n${menuText}\n\nThank you \ud83d\ude4f`;

    window.open(`https://wa.me/918827947091?text=${encodeURIComponent(message)}`, '_blank');
  };

  // ── Render helpers ────────────────────────────────────────────────────────────────
  const errorText = (key: string) => errors[key] ? <p className="text-red-500 text-xs mt-1">{errors[key]}</p> : null;

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-serif font-bold gold-gradient-text text-center mb-4">{t('book.title')}</h1>

        {/* Visual Progress Stepper */}
        <div className="mt-8 px-2">
          <div className="relative flex items-start justify-between">
            <div className="absolute left-8 right-8 sm:left-14 sm:right-14 top-4 h-1 bg-border rounded-full -z-10 overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${step >= 5 ? 100 : ((Math.min(step, 4) - 1) / 3) * 100}%` }}
              />
            </div>
            {[
              { s: 1, label: t('book.step1') },
              { s: 2, label: t('book.step2') },
              { s: 3, label: t('book.step3') },
              { s: 4, label: t('book.step4') },
            ].map(({ s, label }) => {
              const isCompleted = step > s;
              const isCurrent = step === s;
              return (
                <div key={s} className="flex flex-col items-center gap-2 w-20 sm:w-28 text-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300 ${
                      isCompleted
                        ? 'bg-primary border-primary text-primary-foreground shadow-md shadow-primary/30'
                        : isCurrent
                          ? 'bg-primary border-primary text-primary-foreground ring-4 ring-primary/25 scale-110'
                          : 'bg-card border-border text-muted-foreground'
                    }`}
                  >
                    {isCompleted ? <Check className="h-4 w-4 stroke-[3]" /> : s}
                  </div>
                  <span
                    className={`text-[11px] sm:text-xs leading-tight font-medium ${
                      isCompleted || isCurrent ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Live Progress & Saved Indicator */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-primary/20 bg-primary/5 px-4 py-2 text-xs">
            <span className="font-medium text-foreground">
              {step <= 4
                ? (lang === 'hi' ? `चरण ${step} / 4` : `Step ${step} of 4`)
                : (lang === 'hi' ? 'बुकिंग पूर्ण (4 / 4)' : 'Booking Completed (4 / 4)')}
            </span>
            <div className="flex items-center gap-3">
              <span className="text-primary font-medium">
                {lang === 'hi'
                  ? `${totalItems} व्यंजन चयनित`
                  : `${totalItems} ${totalItems === 1 ? 'dish' : 'dishes'} selected`}
              </span>
              {step <= 4 && (
                <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  {lang === 'hi' ? 'डेटा और मेनू सुरक्षित' : 'Data & menu saved'}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-xl">

        {/* ═══════════════════════ Step 1: Customer Details ═══════════════════════ */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{t('book.step1')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>{t('book.fullName')}</Label>
                <Input name="customerName" value={formData.customerName} onChange={handleInputChange} placeholder={t('book.fullNamePh')} />
                {errorText('customerName')}
              </div>
              <div className="space-y-2">
                <Label>{t('book.mobile')}</Label>
                <Input name="mobile" value={formData.mobile} onChange={handleInputChange} placeholder={t('book.mobilePh')} maxLength={10} />
                {errorText('mobile')}
              </div>
              <div className="space-y-2 md:col-span-2">
                <div className="flex items-center gap-2">
                  <Checkbox id="waSame" checked={waSameAsMobile} onCheckedChange={(c: any) => setWaSameAsMobile(!!c)} />
                  <Label htmlFor="waSame" className="cursor-pointer">{t('book.waSame')}</Label>
                </div>
              </div>
              <div className="space-y-2">
                <Label>{t('book.whatsapp')}</Label>
                <Input name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} placeholder={t('book.whatsappPh')} disabled={waSameAsMobile} maxLength={10} />
              </div>
              <div className="space-y-2">
                <Label>{t('book.email')}</Label>
                <Input name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder={t('book.emailPh')} />
                {errorText('email')}
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={nextStep}>{t('book.next')}</Button>
            </div>
          </div>
        )}

        {/* ═══════════════════════ Step 2: Event Details ═══════════════════════ */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{t('book.step2')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>{t('book.functionType')}</Label>
                <Select value={formData.functionType} onValueChange={v => handleSelectChange('functionType', v)}>
                  <SelectTrigger><SelectValue placeholder={t('book.selectEvent')} /></SelectTrigger>
                  <SelectContent className="max-h-72">
                    {eventTypes.map(e => (
                      <SelectItem key={e.value} value={e.value}>{lang === 'hi' ? e.hi : e.en}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errorText('functionType')}
              </div>
              {formData.functionType === 'Other' && (
                <div className="space-y-2">
                  <Label>{t('book.eventName')}</Label>
                  <Input name="eventName" value={formData.eventName} onChange={handleInputChange} placeholder={t('book.eventNamePh')} />
                  {errorText('eventName')}
                </div>
              )}
              <div className="space-y-2">
                <Label>{t('book.eventDate')}</Label>
                <Input name="eventDate" type="date" min={todayISO()} value={formData.eventDate} onChange={handleInputChange} />
                {errorText('eventDate')}
              </div>
              <div className="space-y-2">
                <Label>{t('book.eventTime')}</Label>
                <Select value={formData.eventTime} onValueChange={v => handleSelectChange('eventTime', v)}>
                  <SelectTrigger><SelectValue placeholder={t('book.selectTime')} /></SelectTrigger>
                  <SelectContent>
                    {eventTimes.map(e => <SelectItem key={e.value} value={e.value}>{t(e.key)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t('book.cateringType')}</Label>
                <Select value={formData.cateringType} onValueChange={v => handleSelectChange('cateringType', v)}>
                  <SelectTrigger><SelectValue placeholder={t('book.selectCatering')} /></SelectTrigger>
                  <SelectContent>
                    {cateringTypes.map(e => <SelectItem key={e.value} value={e.value}>{t(e.key)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t('book.venueType')}</Label>
                <Select value={formData.venueType} onValueChange={v => handleSelectChange('venueType', v)}>
                  <SelectTrigger><SelectValue placeholder={t('book.selectVenue')} /></SelectTrigger>
                  <SelectContent>
                    {venueTypes.map(e => <SelectItem key={e.value} value={e.value}>{t(e.key)}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              {formData.venueType === 'other' && (
                <div className="space-y-2 md:col-span-2">
                  <Label>{t('book.venueTypeOther')}</Label>
                  <Input name="venueTypeOther" value={formData.venueTypeOther} onChange={handleInputChange} placeholder={t('book.venueTypeOtherPh')} />
                  {errorText('venueTypeOther')}
                </div>
              )}
              <div className="space-y-2">
                <Label>{t('book.venueName')}</Label>
                <Input name="venueName" value={formData.venueName} onChange={handleInputChange} placeholder={t('book.venuePh')} />
              </div>
              <div className="space-y-2">
                <Label>{t('book.city')}</Label>
                <Input name="city" value={formData.city} onChange={handleInputChange} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>{t('book.venueAddress')}</Label>
                <Input name="venueAddress" value={formData.venueAddress} onChange={handleInputChange} placeholder={t('book.venueAddressPh')} />
              </div>
              <div className="space-y-2">
                <Label>{t('book.pincode')}</Label>
                <Input name="pincode" value={formData.pincode} onChange={handleInputChange} placeholder={t('book.pincodePh')} maxLength={6} />
                {errorText('pincode')}
              </div>
              <div className="space-y-2">
                <Label>{t('book.guestCount')}</Label>
                <Input name="guestCount" type="number" min={10} max={50000} value={formData.guestCount} onChange={handleInputChange} placeholder={t('book.guestPh')} />
                {errorText('guestCount')}
              </div>
              <div className="space-y-2">
                <Label>{t('book.budgetRange')}</Label>
                <Input name="budgetRange" value={formData.budgetRange} onChange={handleInputChange} placeholder={t('book.budgetPh')} />
              </div>
            </div>

            {/* Food Preferences */}
            <div className="space-y-3 pt-2">
              <Label className="text-base">{t('book.foodPref')}</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {foodPrefList.map(f => (
                  <div key={f.value} className="flex items-center gap-2">
                    <Checkbox id={`fp-${f.value}`} checked={formData.foodPreferences.includes(f.value)} onCheckedChange={() => toggleCheckbox('foodPreferences', f.value, formData.foodPreferences)} />
                    <Label htmlFor={`fp-${f.value}`} className="text-sm cursor-pointer">{t(f.key)}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Services */}
            <div className="space-y-3 pt-2">
              <Label className="text-base">{t('book.additionalServices')}</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {svcList.map(s => (
                  <div key={s.value} className="flex items-center gap-2">
                    <Checkbox id={`svc-${s.value}`} checked={formData.additionalServices.includes(s.value)} onCheckedChange={() => toggleCheckbox('additionalServices', s.value, formData.additionalServices)} />
                    <Label htmlFor={`svc-${s.value}`} className="text-sm cursor-pointer">{t(s.key)}</Label>
                  </div>
                ))}
              </div>
              {formData.additionalServices.includes('other') && (
                <div className="space-y-2 pt-2">
                  <Label>{t('book.svcOther')}</Label>
                  <Input name="additionalServicesOther" value={formData.additionalServicesOther} onChange={handleInputChange} placeholder={t('book.svcOtherPh')} />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <Label>{t('book.specialReq')}</Label>
                <Textarea name="specialRequirements" value={formData.specialRequirements} onChange={handleInputChange} placeholder={t('book.specialReqPh')} />
              </div>
              <div className="space-y-2">
                <Label>{t('book.additionalNotes')}</Label>
                <Textarea name="additionalNotes" value={formData.additionalNotes} onChange={handleInputChange} placeholder={t('book.additionalNotesPh')} />
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(1)}>{t('book.back')}</Button>
              <Button onClick={nextStep}>{t('book.next')}</Button>
            </div>
          </div>
        )}

        {/* ═══════════════════════ Step 3: Menu Selection ═══════════════════════ */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{t('book.step3')}</h2>
            <div className="p-6 border border-border rounded-lg bg-muted/50 text-center">
              <p className="text-xl font-bold text-foreground mb-2">{totalItems} {t('book.dishesSelected')}</p>
              <p className="text-muted-foreground text-sm mb-6">{t('book.reviewNote')}</p>
              {totalItems > 0 && (
                <div className="text-left mt-4 space-y-3 max-h-60 overflow-y-auto border border-border rounded-lg p-4 bg-muted/30">
                  {buildMenuLines(lang).map(({ catName, itemNames }) => (
                    <div key={catName}>
                      <p className="font-semibold text-primary text-sm">{catName}</p>
                      <p className="text-muted-foreground text-xs">{itemNames.join(', ')}</p>
                    </div>
                  ))}
                </div>
              )}
              {errorText('menu')}
              <div className="flex justify-center gap-4 mt-6">
                <Button variant="outline" onClick={() => setLocation('/menu')}>{t('book.editMenu')}</Button>
                <Button variant="outline" onClick={saveEventAndAddAnother}>{t('book.addAnotherEvent')}</Button>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(2)}>{t('book.back')}</Button>
              <Button onClick={nextStep}>{t('book.reviewBooking')}</Button>
            </div>
          </div>
        )}

        {/* ═══════════════════════ Step 4: Review & Submit ═══════════════════════ */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{t('book.step4')}</h2>
            <div className="bg-muted/40 p-6 rounded-lg border border-border space-y-4 text-sm">
              {savedEvents.length > 0 && (
                <div className="space-y-3 border-b border-border pb-4">
                  <p className="font-semibold text-primary">{t('book.eventsAdded')} ({savedEvents.length})</p>
                  {savedEvents.map((event, index) => (
                    <div key={`${event.eventDate}-${index}`} className="rounded-md border border-primary/20 p-3">
                      <p className="font-semibold">{index + 1}. {eventTypes.find(e => e.value === event.functionType)?.[lang] || event.functionType}</p>
                      <p className="text-muted-foreground">{event.eventDate} · {event.guestCount} {t('book.guestsLabel')} · {Object.values(event.selectedItems).reduce((n, items) => n + items.length, 0)} {t('book.dishesLabel')}</p>
                    </div>
                  ))}
                </div>
              )}
              <p className="font-semibold text-primary">{savedEvents.length + 1}. {t('book.currentEvent')}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><span className="text-muted-foreground">{t('book.nameLabel')}:</span> {formData.customerName}</div>
                <div><span className="text-muted-foreground">{t('book.mobile')}:</span> {formData.mobile}</div>
                <div><span className="text-muted-foreground">{t('book.eventLabel')}:</span> {eventTypes.find(e => e.value === formData.functionType)?.[lang] || formData.functionType}</div>
                <div><span className="text-muted-foreground">{t('book.dateLabel')}:</span> {formData.eventDate}</div>
                <div><span className="text-muted-foreground">{t('book.guestsLabel')}:</span> {formData.guestCount}</div>
                <div><span className="text-muted-foreground">{t('book.dishesLabel')}:</span> {totalItems}</div>
                {formData.eventName && <div><span className="text-muted-foreground">{t('book.eventName')}:</span> {formData.eventName}</div>}
                {formData.eventTime && <div><span className="text-muted-foreground">{t('book.eventTime')}:</span> {t(`book.time.${formData.eventTime}` as any)}</div>}
                {formData.cateringType && <div><span className="text-muted-foreground">{t('book.cateringType')}:</span> {t(`book.catering.${formData.cateringType}` as any)}</div>}
                {formData.venueType && <div><span className="text-muted-foreground">{t('book.venueType')}:</span> {t(`book.venue.${formData.venueType}` as any)}{formData.venueType === 'other' ? ` (${formData.venueTypeOther})` : ''}</div>}
                {formData.venueName && <div><span className="text-muted-foreground">{t('book.venueName')}:</span> {formData.venueName}</div>}
                {formData.venueAddress && <div><span className="text-muted-foreground">{t('book.venueAddress')}:</span> {formData.venueAddress}</div>}
                {formData.city && <div><span className="text-muted-foreground">{t('book.city')}:</span> {formData.city}</div>}
                {formData.pincode && <div><span className="text-muted-foreground">{t('book.pincode')}:</span> {formData.pincode}</div>}
                {formData.budgetRange && <div><span className="text-muted-foreground">{t('book.budgetRange')}:</span> {formData.budgetRange}</div>}
                {formData.foodPreferences.length > 0 && (
                  <div className="md:col-span-2">
                    <span className="text-muted-foreground">{t('book.foodPref')}:</span> {formData.foodPreferences.map((v: string) => t(`book.food.${v}` as any)).join(', ')}
                  </div>
                )}
                {formData.additionalServices.length > 0 && (
                  <div className="md:col-span-2">
                    <span className="text-muted-foreground">{t('book.additionalServices')}:</span> {formData.additionalServices.map((v: string) => t(`book.svc.${v}` as any)).join(', ')}{formData.additionalServices.includes('other') ? ` — ${formData.additionalServicesOther}` : ''}
                  </div>
                )}
                {formData.specialRequirements && (
                  <div className="md:col-span-2"><span className="text-muted-foreground">{t('book.specialReq')}:</span> {formData.specialRequirements}</div>
                )}
                {formData.additionalNotes && (
                  <div className="md:col-span-2"><span className="text-muted-foreground">{t('book.additionalNotes')}:</span> {formData.additionalNotes}</div>
                )}
              </div>
              <div className="border-t border-border pt-4 flex justify-center">
                <Button variant="outline" onClick={saveEventAndAddAnother}>{t('book.addAnotherEvent')}</Button>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(3)}>{t('book.back')}</Button>
              <Button onClick={handleSubmit} disabled={createBooking.isPending} className="gold-shimmer">
                {createBooking.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('book.confirm')}
              </Button>
            </div>
          </div>
        )}

        {/* ═══════════════════════ Step 5: Success ═══════════════════════ */}
        {step === 5 && (
          <div className="text-center py-12 space-y-6">
            <div className="mx-auto w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-foreground">{t('book.submitted')}</h2>
            <p className="text-muted-foreground">{t('book.submittedMsg')}</p>

            <div className="inline-block bg-background border border-primary/30 rounded-lg px-6 py-4 mt-4">
              <p className="text-sm text-muted-foreground mb-1">{t('book.refNumber')}</p>
              <p className="text-2xl font-mono font-bold text-primary tracking-wider">{bookingRef}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 pt-8 border-t border-border flex-wrap">
              <Button onClick={sendWhatsApp} className="bg-[#25D366] hover:bg-[#128C7E] text-white">
                <MessageCircle className="mr-2 h-5 w-5" />
                {t('book.whatsappBtn')}
              </Button>
              <Button variant="outline" onClick={() => { setPdfLoading('en'); generateEnglishPDF(); setPdfLoading(null); }} disabled={pdfLoading === 'en'} className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                {pdfLoading === 'en' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileDown className="mr-2 h-5 w-5" />}
                {t('book.pdfEn')}
              </Button>
              <Button variant="outline" onClick={async () => { setPdfLoading('hi'); await generateHindiPDF(); setPdfLoading(null); }} disabled={pdfLoading === 'hi'} className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                {pdfLoading === 'hi' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileDown className="mr-2 h-5 w-5" />}
                {t('book.pdfHi')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
