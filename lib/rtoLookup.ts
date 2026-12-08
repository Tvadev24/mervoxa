export type DocHealthStatus = 'ACTIVE' | 'VALID' | 'CLEAR' | 'EXPIRED' | 'DUE_SOON' | 'SUSPENDED' | 'NONE' | 'DUE';

export interface VehiclePaperRecord {
  regNo: string;
  formattedRegNo: string;
  state: string;
  rtoOffice: string;
  ownerNameMasked: string;
  vehicleClass: string;
  makerModel: string;
  fuelType: 'PETROL' | 'DIESEL' | 'CNG' | 'ELECTRIC' | 'HYBRID';
  emissionNorms: string;
  color: string;
  registrationDate: string;
  vehicleAgeYears: number;
  rcStatus: 'ACTIVE' | 'EXPIRED' | 'SUSPENDED' | 'SCRAPPED';
  rcValidUpto: string;
  fitnessStatus: 'VALID' | 'EXPIRED' | 'DUE_SOON';
  fitnessValidUpto: string;
  insuranceStatus: 'ACTIVE' | 'EXPIRED';
  insuranceCompany: string;
  insurancePolicyMasked: string;
  insuranceValidUpto: string;
  puccStatus: 'VALID' | 'EXPIRED';
  puccNumber: string;
  puccValidUpto: string;
  roadTaxStatus: 'PAID' | 'LTT' | 'DUE';
  roadTaxPaidUpto: string;
  hypothecationStatus: 'NONE' | 'ACTIVE';
  financierName: string;
  blacklistStatus: 'CLEAR' | 'BLACKLISTED';
  pendingChallans: number;
  scrappingEligibility: {
    eligible: boolean;
    badge: string;
    reason: string;
    estimatedTaxRebate: string;
  };
  source: 'live_api' | 'demo_preview';
  providerLabel: string;
  checkedAt: string;
}

const STATE_NAMES: Record<string, string> = {
  DL: 'Delhi NCT',
  MH: 'Maharashtra',
  UP: 'Uttar Pradesh',
  HR: 'Haryana',
  UK: 'Uttarakhand',
  RJ: 'Rajasthan',
  KA: 'Karnataka',
  GJ: 'Gujarat',
  TN: 'Tamil Nadu',
  WB: 'West Bengal',
  PB: 'Punjab',
  MP: 'Madhya Pradesh',
  BR: 'Bihar',
  TS: 'Telangana',
  TG: 'Telangana',
  AP: 'Andhra Pradesh',
  KL: 'Kerala',
  GA: 'Goa',
  CH: 'Chandigarh',
  OD: 'Odisha',
  OR: 'Odisha',
  JH: 'Jharkhand',
  CG: 'Chhattisgarh',
  AS: 'Assam',
  HP: 'Himachal Pradesh',
  JK: 'Jammu & Kashmir',
};

const RTO_OFFICES: Record<string, string> = {
  DL01: 'Mall Road (North Delhi RTO)',
  DL02: 'Tilak Marg (New Delhi RTO)',
  DL03: 'Sheikh Sarai (South Delhi RTO)',
  DL04: 'Janakpuri (West Delhi RTO)',
  DL05: 'Loni Road (North East Delhi RTO)',
  DL06: 'Sarai Kale Khan (Central Delhi RTO)',
  DL07: 'Mayur Vihar (East Delhi RTO)',
  DL08: 'Wazirpur (North West Delhi RTO)',
  DL09: 'Dwarka / Palam (South West Delhi RTO)',
  DL10: 'Raja Garden (West II Delhi RTO)',
  DL11: 'Rohini (North West II Delhi RTO)',
  DL12: 'Vasant Vihar (South West II Delhi RTO)',
  DL13: 'Surajmal Vihar (East II Delhi RTO)',
  MH01: 'Tardeo (Mumbai Central RTO)',
  MH02: 'Andheri West (Mumbai West RTO)',
  MH03: 'Wadala (Mumbai East RTO)',
  MH04: 'Thane RTO',
  MH05: 'Kalyan RTO',
  MH12: 'Pune RTO',
  MH14: 'Pimpri-Chinchwad (PCMC RTO)',
  MH43: 'Vashi (Navi Mumbai RTO)',
  MH46: 'Panvel RTO',
  MH47: 'Borivali (Mumbai North RTO)',
  UP14: 'Ghaziabad RTO',
  UP16: 'Noida (Gautam Buddha Nagar RTO)',
  UP32: 'Lucknow RTO',
  UP78: 'Kanpur Nagar RTO',
  UP80: 'Agra RTO',
  UP15: 'Meerut RTO',
  HR26: 'Gurugram North RTO',
  HR51: 'Faridabad RTO',
  HR55: 'Gurugram Commercial RTO',
  HR98: 'Badshahpur (Gurugram South RTO)',
  UK07: 'Dehradun RTO',
  UK08: 'Haridwar RTO',
  UK17: 'Roorkee ARTO',
  RJ14: 'Jaipur RTO',
  RJ02: 'Alwar RTO',
  RJ40: 'Bhiwadi DTO',
  KA01: 'Koramangala (Bengaluru Central RTO)',
  KA02: 'Rajajinagar (Bengaluru West RTO)',
  KA03: 'Indiranagar (Bengaluru East RTO)',
  KA04: 'Yeshwanthpur (Bengaluru North RTO)',
  KA05: 'Jayanagar (Bengaluru South RTO)',
};

export function normalizeRegNo(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function isValidIndianRegNo(cleaned: string): boolean {
  // Standard Indian format (e.g., DL03CC4477, MH02A1234) or BH series (22BH1234AB)
  const standard = /^[A-Z]{2}\d{1,2}[A-Z]{0,3}\d{1,4}$/;
  const bhSeries = /^\d{2}BH\d{4}[A-Z]{1,2}$/;
  return cleaned.length >= 6 && cleaned.length <= 12 && (standard.test(cleaned) || bhSeries.test(cleaned));
}

export function formatIndianRegNo(cleaned: string): string {
  const m = cleaned.match(/^([A-Z]{2})(\d{2})([A-Z]{1,3})(\d{1,4})$/);
  if (m) return `${m[1]} ${m[2]} ${m[3]} ${m[4]}`;
  const bh = cleaned.match(/^(\d{2})(BH)(\d{4})([A-Z]{1,2})$/);
  if (bh) return `${bh[1]} ${bh[2]} ${bh[3]} ${bh[4]}`;
  return cleaned;
}

export function resolveRtoDetails(cleaned: string): { state: string; rtoOffice: string } {
  if (/^\d{2}BH/.test(cleaned)) {
    return {
      state: 'All-India (Bharat Series)',
      rtoOffice: 'MoRTH Central BH Registry',
    };
  }
  const stateCode = cleaned.slice(0, 2);
  const rtoPrefix = cleaned.slice(0, 4);
  const state = STATE_NAMES[stateCode] ?? `State Code ${stateCode}`;
  const rtoOffice = RTO_OFFICES[rtoPrefix] ?? `${state} Regional Transport Office (${rtoPrefix})`;
  return { state, rtoOffice };
}

function deterministicHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Generates deterministic, realistic preview records ONLY when no live RC_API_KEY
 * is configured on the server. The API response marks source as 'demo_preview' so
 * the UI clearly informs the user that live VAHAN records require an API key.
 */
export function buildDemoPreviewRecord(cleaned: string): VehiclePaperRecord {
  const { state, rtoOffice } = resolveRtoDetails(cleaned);
  const h = deterministicHash(cleaned);

  const models: Array<{ maker: string; className: string; fuel: 'DIESEL' | 'PETROL' | 'CNG' }> = [
    { maker: 'MARUTI SUZUKI SWIFT DZIRE VDI', className: 'Motor Car (LMV)', fuel: 'DIESEL' },
    { maker: 'HYUNDAI i20 SPORTZ 1.2', className: 'Motor Car (LMV)', fuel: 'PETROL' },
    { maker: 'HONDA CITY i-VTEC VX', className: 'Motor Car (LMV)', fuel: 'PETROL' },
    { maker: 'TOYOTA INNOVA 2.5 GX', className: 'Motor Car (LMV)', fuel: 'DIESEL' },
    { maker: 'TATA INDICA VISTA TDi', className: 'Motor Car (LMV)', fuel: 'DIESEL' },
    { maker: 'MAHINDRA SCORPIO S10', className: 'Motor Car (SUV / LMV)', fuel: 'DIESEL' },
  ];

  const chosen = models[h % models.length];
  const currentYear = 2026;
  const ageYears = chosen.fuel === 'DIESEL' ? 10 + (h % 6) : 13 + (h % 5);
  const regYear = currentYear - ageYears;
  const regMonth = ((h >> 3) % 12) + 1;
  const regDay = ((h >> 6) % 27) + 1;
  const pad = (n: number) => String(n).padStart(2, '0');
  const registrationDate = `${pad(regDay)}-${pad(regMonth)}-${regYear}`;

  const rcExpiryYear = regYear + 15;
  const rcExpired = rcExpiryYear <= currentYear;
  const isNgtZone = ['DL', 'HR', 'UP'].includes(cleaned.slice(0, 2));
  const isDieselOver10 = chosen.fuel === 'DIESEL' && ageYears >= 10;
  const isPetrolOver15 = chosen.fuel !== 'DIESEL' && ageYears >= 15;
  const scrappingEligible = rcExpired || isDieselOver10 || isPetrolOver15;

  const owners = ['R*** K*** SHARMA', 'A*** V*** MEHTA', 'S*** P*** GUPTA', 'M*** S*** PATEL', 'V*** R*** DESHMUKH'];
  const insurers = ['ICICI Lombard General Insurance', 'HDFC ERGO General Insurance', 'Bajaj Allianz General Insurance', 'New India Assurance Co. Ltd.'];
  const colors = ['Pearl Arctic White', 'Sleek Silver Metallic', 'Granite Grey', 'Midnight Black'];
  const financiers = ['HDFC Bank Ltd.', 'ICICI Bank Ltd.', 'State Bank of India'];

  const insActive = (h % 3) === 0;
  const puccValid = (h % 4) === 0;
  const hpActive = (h % 5) === 0;
  const pendingChallans = h % 3 === 0 ? 1 : 0;

  let reason = 'Vehicle meets voluntary MoRTH fleet modernization criteria with CoD tax rebate eligibility.';
  if (isNgtZone && isDieselOver10) {
    reason = `Diesel vehicle is ${ageYears} years old in NCR/NGT belt (10-yr mandate exceeded). Mandatory authorized scrapping advised.`;
  } else if (isPetrolOver15 || rcExpired) {
    reason = `Vehicle has crossed ${ageYears} years (15-yr RC validity cycle). Eligible for MoRTH Certificate of Deposit (CoD).`;
  } else if (isDieselOver10) {
    reason = `Diesel vehicle is ${ageYears} years old. Eligible for MoRTH scrappage valuation & up to 25% new car road tax concession.`;
  }

  return {
    regNo: cleaned,
    formattedRegNo: formatIndianRegNo(cleaned),
    state,
    rtoOffice,
    ownerNameMasked: owners[h % owners.length],
    vehicleClass: chosen.className,
    makerModel: chosen.maker,
    fuelType: chosen.fuel,
    emissionNorms: regYear <= 2010 ? 'BHARAT STAGE III' : 'BHARAT STAGE IV',
    color: colors[h % colors.length],
    registrationDate,
    vehicleAgeYears: ageYears,
    rcStatus: rcExpired ? 'EXPIRED' : 'ACTIVE',
    rcValidUpto: `${pad(regDay)}-${pad(regMonth)}-${rcExpiryYear}`,
    fitnessStatus: rcExpired ? 'EXPIRED' : 'VALID',
    fitnessValidUpto: `${pad(regDay)}-${pad(regMonth)}-${rcExpiryYear}`,
    insuranceStatus: insActive ? 'ACTIVE' : 'EXPIRED',
    insuranceCompany: insurers[h % insurers.length],
    insurancePolicyMasked: `POL****${String(1000 + (h % 8999))}`,
    insuranceValidUpto: insActive ? `18-09-${currentYear + 1}` : `14-05-${currentYear - 1}`,
    puccStatus: puccValid ? 'VALID' : 'EXPIRED',
    puccNumber: `${cleaned.slice(0, 2)}0${(h % 9) + 1}PUCC${String(10000 + (h % 89999))}`,
    puccValidUpto: puccValid ? `22-04-${currentYear + 1}` : `10-11-${currentYear - 1}`,
    roadTaxStatus: 'LTT',
    roadTaxPaidUpto: 'One-Time Life Tax (LTT)',
    hypothecationStatus: hpActive ? 'ACTIVE' : 'NONE',
    financierName: hpActive ? financiers[h % financiers.length] : 'Not Hypothecated (Clean Title)',
    blacklistStatus: 'CLEAR',
    pendingChallans,
    scrappingEligibility: {
      eligible: scrappingEligible,
      badge: scrappingEligible ? 'Scrapping Eligible • CoD Qualified' : 'Active RC • Voluntary Scrap Eligible',
      reason,
      estimatedTaxRebate: 'Up to 25% Road Tax Rebate on New Vehicle',
    },
    source: 'demo_preview',
    providerLabel: 'Sample Preview Mode (Configure RC_API_KEY for Live Parivahan Data)',
    checkedAt: new Date().toISOString(),
  };
}
