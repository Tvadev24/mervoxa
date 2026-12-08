import { NextRequest, NextResponse } from 'next/server';
import {
  buildDemoPreviewRecord,
  formatIndianRegNo,
  isValidIndianRegNo,
  normalizeRegNo,
  resolveRtoDetails,
  type VehiclePaperRecord,
} from '@/lib/rtoLookup';

export const dynamic = 'force-dynamic';

function parseDateYear(dateStr?: string): number | null {
  if (!dateStr) return null;
  const match = dateStr.match(/(19|20)\d{2}/);
  return match ? Number(match[0]) : null;
}

function isFutureOrValidDate(dateStr?: string): boolean {
  if (!dateStr) return false;
  if (/LTT|LIFETIME/i.test(dateStr)) return true;
  // Support DD-MM-YYYY or YYYY-MM-DD
  const ddmmyyyy = dateStr.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);
  const parsed = ddmmyyyy
    ? new Date(Number(ddmmyyyy[3]), Number(ddmmyyyy[2]) - 1, Number(ddmmyyyy[1]))
    : new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.getTime() >= Date.now();
}

function normalizeProviderResponse(
  raw: Record<string, any>,
  cleaned: string,
  providerName: string
): VehiclePaperRecord {
  const data = raw?.data && typeof raw.data === 'object' ? raw.data : raw;
  const { state, rtoOffice } = resolveRtoDetails(cleaned);

  const regDate =
    data.registration_date ||
    data.reg_date ||
    data.regn_dt ||
    data.registrationDate ||
    'N/A';

  const regYear = parseDateYear(regDate);
  const currentYear = new Date().getFullYear();
  const ageYears = regYear ? Math.max(0, currentYear - regYear) : 0;

  const rcValidUpto = data.fit_up_to || data.rc_expiry_date || data.fitUpto || 'N/A';
  const rcStatusRaw = String(data.rc_status || data.status || '').toUpperCase();
  const rcExpired = rcStatusRaw.includes('EXPIRE') || (rcValidUpto !== 'N/A' && !isFutureOrValidDate(rcValidUpto));

  const insuranceValidUpto = data.insurance_upto || data.insurance_expiry || data.insuranceValidUpto || 'N/A';
  const insuranceActive = insuranceValidUpto !== 'N/A' && isFutureOrValidDate(insuranceValidUpto);

  const puccValidUpto = data.pucc_upto || data.pucc_expiry || data.puccValidUpto || 'N/A';
  const puccValid = puccValidUpto !== 'N/A' && isFutureOrValidDate(puccValidUpto);

  const fuelRaw = String(data.fuel_type || data.fuel_descr || data.fuelType || 'PETROL').toUpperCase();
  const fuelType: VehiclePaperRecord['fuelType'] = fuelRaw.includes('DIESEL')
    ? 'DIESEL'
    : fuelRaw.includes('CNG')
    ? 'CNG'
    : fuelRaw.includes('ELEC') || fuelRaw.includes('EV')
    ? 'ELECTRIC'
    : fuelRaw.includes('HYB')
    ? 'HYBRID'
    : 'PETROL';

  const taxUpto = data.tax_upto || data.tax_paid_upto || 'One-Time Life Tax (LTT)';
  const financier = String(data.financer || data.financier || data.hypothecation || '').trim();
  const hasHypothecation = Boolean(financier && !/none|na|n\/a|no/i.test(financier));

  const blacklistRaw = String(data.blacklist_status || data.blacklistStatus || '').toUpperCase();
  const isBlacklisted = blacklistRaw.includes('YES') || blacklistRaw.includes('BLACKLIST');

  const isDieselOver10 = fuelType === 'DIESEL' && ageYears >= 10;
  const isOver15 = ageYears >= 15 || rcExpired;
  const eligible = isDieselOver10 || isOver15;

  return {
    regNo: cleaned,
    formattedRegNo: formatIndianRegNo(cleaned),
    state: data.state || state,
    rtoOffice: data.registered_at || data.rto || rtoOffice,
    ownerNameMasked: data.owner_name || data.ownerName || 'Registered Owner (Verified)',
    vehicleClass: data.vehicle_category_description || data.vehicle_class || 'Motor Vehicle',
    makerModel:
      [data.maker_description || data.maker, data.maker_model || data.model]
        .filter(Boolean)
        .join(' ') || 'Registered Vehicle',
    fuelType,
    emissionNorms: data.norms_type || data.norms_descr || 'MoRTH Compliant',
    color: data.color || 'N/A',
    registrationDate: regDate,
    vehicleAgeYears: ageYears,
    rcStatus: rcStatusRaw.includes('SUSPEND')
      ? 'SUSPENDED'
      : rcExpired
      ? 'EXPIRED'
      : 'ACTIVE',
    rcValidUpto,
    fitnessStatus: rcExpired ? 'EXPIRED' : 'VALID',
    fitnessValidUpto: rcValidUpto,
    insuranceStatus: insuranceActive ? 'ACTIVE' : 'EXPIRED',
    insuranceCompany: data.insurance_company || 'Registered Insurer',
    insurancePolicyMasked: data.insurance_policy_number || 'On Record',
    insuranceValidUpto,
    puccStatus: puccValid ? 'VALID' : 'EXPIRED',
    puccNumber: data.pucc_number || 'On Record',
    puccValidUpto,
    roadTaxStatus: /LTT|LIFE/i.test(taxUpto) ? 'LTT' : isFutureOrValidDate(taxUpto) ? 'PAID' : 'DUE',
    roadTaxPaidUpto: taxUpto,
    hypothecationStatus: hasHypothecation ? 'ACTIVE' : 'NONE',
    financierName: hasHypothecation ? financier : 'Not Hypothecated (Clean Title)',
    blacklistStatus: isBlacklisted ? 'BLACKLISTED' : 'CLEAR',
    pendingChallans: Number(data.pending_challans ?? 0),
    scrappingEligibility: {
      eligible,
      badge: eligible ? 'Scrapping Eligible • CoD Qualified' : 'Active RC • Voluntary Scrap Eligible',
      reason: eligible
        ? `Vehicle age (${ageYears} yrs, ${fuelType}) qualifies for official MoRTH scrappage and Certificate of Deposit (CoD) tax rebate.`
        : `Vehicle papers checked (${ageYears} yrs old). Eligible for voluntary recycling and fair steel scrap payout.`,
      estimatedTaxRebate: 'Up to 25% Road Tax Rebate on New Vehicle',
    },
    source: 'live_api',
    providerLabel: `Live RTO Verification (${providerName})`,
    checkedAt: new Date().toISOString(),
  };
}

async function fetchLiveRcRecord(cleaned: string): Promise<VehiclePaperRecord> {
  const apiKey = process.env.RC_API_KEY?.trim();
  const provider = (process.env.RC_API_PROVIDER || 'surepass').toLowerCase();
  const customUrl = process.env.RC_API_URL?.trim();

  if (!apiKey) {
    return buildDemoPreviewRecord(cleaned);
  }

  let endpoint = customUrl || 'https://kyc-api.surepass.io/api/v1/rc/rc-full';
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  let body: Record<string, unknown> = { id_number: cleaned };

  if (provider === 'gridlines') {
    endpoint = customUrl || 'https://api.gridlines.io/rc-api/fetch-detailed';
    headers['X-Auth-Type'] = 'API-Key';
    headers['X-API-Key'] = apiKey;
    body = { rc_number: cleaned, consent: 'Y' };
  } else if (provider === 'apisetu') {
    endpoint = customUrl || 'https://apisetu.gov.in/certificate/v3/transport/rvcer';
    headers['X-APISETU-APIKEY'] = apiKey;
    if (process.env.RC_API_CLIENT_ID) {
      headers['X-APISETU-CLIENTID'] = process.env.RC_API_CLIENT_ID;
    }
    body = { txnId: crypto.randomUUID(), format: 'json', certificateParameters: { reg_no: cleaned } };
  } else {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
    cache: 'no-store',
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Upstream RC provider error (${response.status}): ${errText.slice(0, 200)}`);
  }

  const payload = (await response.json()) as Record<string, any>;
  return normalizeProviderResponse(payload, cleaned, provider.toUpperCase());
}

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get('reg') || '';
  const cleaned = normalizeRegNo(raw);

  if (!isValidIndianRegNo(cleaned)) {
    return NextResponse.json(
      {
        error: 'Please enter a valid Indian vehicle registration number (e.g. DL03CC4477 or MH02DN8821).',
      },
      { status: 400 }
    );
  }

  try {
    const record = await fetchLiveRcRecord(cleaned);
    return NextResponse.json(record, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to fetch vehicle records.';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { regNo?: string };
    const cleaned = normalizeRegNo(body?.regNo || '');

    if (!isValidIndianRegNo(cleaned)) {
      return NextResponse.json(
        {
          error: 'Please enter a valid Indian vehicle registration number (e.g. DL03CC4477 or MH02DN8821).',
        },
        { status: 400 }
      );
    }

    const record = await fetchLiveRcRecord(cleaned);
    return NextResponse.json(record, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to fetch vehicle records.';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
