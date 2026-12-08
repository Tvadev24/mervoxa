'use client';

import React, { useEffect, useState } from 'react';
import {
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ShieldCheck,
  FileCheck2,
  Car,
  HeartPulse,
  Shield,
  Wind,
  Landmark,
  FileWarning,
  Receipt,
  Printer,
  ExternalLink,
  ArrowRight,
  Info,
  Loader2,
} from 'lucide-react';
import type { VehiclePaperRecord } from '@/lib/rtoLookup';

interface RcStatusReportProps {
  initialReg?: string;
  onOpenQuoteWithReg?: (regNo: string) => void;
}

const SAMPLE_PLATES = ['DL03CC4477', 'MH02DN8821', 'UP16BT1904', 'HR26DK5102'];

function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: 'good' | 'warn' | 'bad';
}) {
  const styles =
    tone === 'good'
      ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
      : tone === 'warn'
      ? 'bg-amber-100 text-amber-800 border-amber-200'
      : 'bg-rose-100 text-rose-800 border-rose-200';

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border uppercase tracking-wide ${styles}`}
    >
      {tone === 'good' && <CheckCircle2 className="w-3 h-3" />}
      {tone === 'warn' && <AlertTriangle className="w-3 h-3" />}
      {tone === 'bad' && <XCircle className="w-3 h-3" />}
      <span>{label}</span>
    </span>
  );
}

export default function RcStatusReport({
  initialReg = '',
  onOpenQuoteWithReg,
}: RcStatusReportProps) {
  const [inputReg, setInputReg] = useState(initialReg.toUpperCase());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [record, setRecord] = useState<VehiclePaperRecord | null>(null);

  const fetchVehicleStatus = async (regValue: string) => {
    const trimmed = regValue.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/vehicle-status?reg=${encodeURIComponent(trimmed)}`, {
        cache: 'no-store',
      });
      const json = await res.json();
      if (!res.ok) {
        setRecord(null);
        setError(json?.error || 'Unable to verify registration number.');
      } else {
        setRecord(json as VehiclePaperRecord);
      }
    } catch {
      setRecord(null);
      setError('Network error while checking vehicle paper status. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const cleanInit = initialReg.trim().toUpperCase();
    if (cleanInit) {
      setInputReg(cleanInit);
      fetchVehicleStatus(cleanInit);
    }
  }, [initialReg]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchVehicleStatus(inputReg);
  };

  const handleSampleClick = (plate: string) => {
    setInputReg(plate);
    fetchVehicleStatus(plate);
  };

  return (
    <div className="space-y-8">
      {/* Search Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 flex items-center bg-[#f8faf9] border border-slate-300 focus-within:border-emerald-600 focus-within:ring-4 focus-within:ring-emerald-500/10 rounded-xl px-4 py-3 transition-all">
              <div className="flex flex-col items-center justify-center pr-3 mr-3 border-r border-slate-300 select-none">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600 mb-0.5" />
                <span className="text-[9px] font-mono font-extrabold text-blue-800 tracking-tighter">
                  IND
                </span>
              </div>
              <input
                type="text"
                required
                value={inputReg}
                onChange={(e) => setInputReg(e.target.value.toUpperCase())}
                placeholder="Enter Vehicle Number (e.g. DL03CC4477, MH02DN8821)"
                maxLength={14}
                className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 text-sm sm:text-base font-bold font-mono uppercase tracking-wider outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-7 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#059669] hover:bg-[#047857] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-none whitespace-nowrap"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Checking Papers...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Check All Paper Status</span>
                </>
              )}
            </button>
          </div>

          {/* Sample quick-test numbers */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
            <span className="font-semibold text-slate-800">Try sample number:</span>
            {SAMPLE_PLATES.map((plate) => (
              <button
                key={plate}
                type="button"
                onClick={() => handleSampleClick(plate)}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 border border-slate-200 font-mono text-[11px] font-bold text-slate-700 transition-colors cursor-pointer shadow-none"
              >
                {plate}
              </button>
            ))}
          </div>
        </form>

        {error && (
          <div className="mt-5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 flex items-start gap-2.5 font-medium">
            <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-3">
          <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
          <div className="font-heading font-bold text-base text-slate-900">
            Retrieving Vehicle Registration &amp; Statutory Paper Status...
          </div>
          <p className="text-xs text-slate-700">
            Checking RC validity, Fitness, Insurance, PUCC, Road Tax, and Hypothecation records.
          </p>
        </div>
      )}

      {/* Result Report Dossier */}
      {!loading && record && (
        <div className="space-y-6 animate-fadeIn">
          {/* Transparent Source Mode Banner */}
          {record.source === 'demo_preview' ? (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
                <Info className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                <div>
                  <strong>Sample Preview Mode:</strong> Accurate RTO &amp; state parsed for{' '}
                  <span className="font-mono font-bold">{record.formattedRegNo}</span> with representative paper statuses.
                  To display 100% live Parivahan VAHAN records for every car, add an authorized{' '}
                  <code className="px-1.5 py-0.5 rounded bg-amber-100 font-mono text-[11px]">RC_API_KEY</code>{' '}
                  (Surepass / Gridlines / API Setu) in server environment variables.
                </div>
              </div>
              <a
                href="https://vahan.parivahan.gov.in/nrservices/faces/user/citizen/citizenlogin.xhtml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-amber-300 text-[11px] font-bold text-amber-900 hover:bg-amber-100 transition-colors whitespace-nowrap flex-shrink-0"
              >
                <span>Open Official Parivahan</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3 text-xs text-emerald-900">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{record.providerLabel}</span>
              </div>
              <span className="font-mono text-[11px] text-emerald-700">
                Verified on {new Date(record.checkedAt).toLocaleDateString('en-IN')}
              </span>
            </div>
          )}

          {/* Top Vehicle Identity Dossier Card */}
          <div className="bg-[#034435] text-white rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center bg-white text-slate-900 rounded-md border-2 border-slate-300 overflow-hidden">
                    <span className="bg-blue-700 text-white text-[9px] font-mono font-bold px-2 py-1.5">
                      IND
                    </span>
                    <span className="px-3 py-1 font-mono font-extrabold text-base sm:text-lg tracking-widest">
                      {record.formattedRegNo}
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                      record.rcStatus === 'ACTIVE'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                        : 'bg-rose-500/25 text-rose-200 border border-rose-400/40'
                    }`}
                  >
                    RC {record.rcStatus}
                  </span>
                </div>

                <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                  {record.makerModel}
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                  <div className="bg-white/10 rounded-lg p-2.5 border border-white/10">
                    <div className="text-emerald-300/80 text-[10px] uppercase font-mono">Owner</div>
                    <div className="font-bold text-white mt-0.5 truncate">{record.ownerNameMasked}</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-2.5 border border-white/10">
                    <div className="text-emerald-300/80 text-[10px] uppercase font-mono">Fuel / Norms</div>
                    <div className="font-bold text-white mt-0.5 truncate">
                      {record.fuelType} &bull; {record.emissionNorms.replace('BHARAT STAGE ', 'BS-')}
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-2.5 border border-white/10">
                    <div className="text-emerald-300/80 text-[10px] uppercase font-mono">Reg Date</div>
                    <div className="font-bold text-white mt-0.5">{record.registrationDate}</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-2.5 border border-white/10">
                    <div className="text-emerald-300/80 text-[10px] uppercase font-mono">Vehicle Age</div>
                    <div className="font-bold text-white mt-0.5">{record.vehicleAgeYears} Years</div>
                  </div>
                </div>

                <div className="text-xs text-emerald-100/90 pt-1">
                  <strong>Registering Authority:</strong> {record.rtoOffice} ({record.state})
                </div>
              </div>

              {/* Right Scrapping Eligibility Box */}
              <div className="lg:col-span-5 bg-white text-slate-900 rounded-xl p-5 space-y-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-800 uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{record.scrappingEligibility.badge}</span>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed">
                  {record.scrappingEligibility.reason}
                </p>
                <div className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                  {record.scrappingEligibility.estimatedTaxRebate}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuoteWithReg?.(record.formattedRegNo)}
                  className="w-full py-2.5 px-4 rounded-full text-xs font-bold text-white bg-[#059669] hover:bg-[#047857] transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-none"
                >
                  <span>Get Scrap Cash Value for {record.formattedRegNo}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 7 Statutory Paper Status Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-extrabold text-lg sm:text-xl text-slate-900 flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-emerald-600" />
                <span>Complete Statutory Paper Status</span>
              </h3>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:border-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer shadow-none"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Status</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* 1. RC Status */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-heading font-bold text-sm text-slate-900">
                    <Car className="w-4 h-4 text-emerald-600" />
                    <span>Registration Certificate (RC)</span>
                  </div>
                  <StatusPill
                    label={record.rcStatus}
                    tone={record.rcStatus === 'ACTIVE' ? 'good' : 'bad'}
                  />
                </div>
                <div className="text-xs text-slate-800 space-y-1">
                  <div>
                    <strong>Valid Upto:</strong> {record.rcValidUpto}
                  </div>
                  <div>
                    <strong>Class:</strong> {record.vehicleClass}
                  </div>
                </div>
              </div>

              {/* 2. Fitness Certificate */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-heading font-bold text-sm text-slate-900">
                    <HeartPulse className="w-4 h-4 text-emerald-600" />
                    <span>Fitness Certificate (FC)</span>
                  </div>
                  <StatusPill
                    label={record.fitnessStatus}
                    tone={record.fitnessStatus === 'VALID' ? 'good' : 'bad'}
                  />
                </div>
                <div className="text-xs text-slate-800 space-y-1">
                  <div>
                    <strong>Fitness Upto:</strong> {record.fitnessValidUpto}
                  </div>
                  <div>
                    <strong>NGT / Age Rule:</strong> {record.vehicleAgeYears} Years Completed
                  </div>
                </div>
              </div>

              {/* 3. Motor Insurance */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-heading font-bold text-sm text-slate-900">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    <span>Motor Insurance Policy</span>
                  </div>
                  <StatusPill
                    label={record.insuranceStatus}
                    tone={record.insuranceStatus === 'ACTIVE' ? 'good' : 'bad'}
                  />
                </div>
                <div className="text-xs text-slate-800 space-y-1">
                  <div className="truncate">
                    <strong>Insurer:</strong> {record.insuranceCompany}
                  </div>
                  <div>
                    <strong>Valid Upto:</strong> {record.insuranceValidUpto} ({record.insurancePolicyMasked})
                  </div>
                </div>
              </div>

              {/* 4. PUCC Pollution Certificate */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-heading font-bold text-sm text-slate-900">
                    <Wind className="w-4 h-4 text-emerald-600" />
                    <span>Pollution Control (PUCC)</span>
                  </div>
                  <StatusPill
                    label={record.puccStatus}
                    tone={record.puccStatus === 'VALID' ? 'good' : 'bad'}
                  />
                </div>
                <div className="text-xs text-slate-800 space-y-1">
                  <div>
                    <strong>PUCC No:</strong> <span className="font-mono">{record.puccNumber}</span>
                  </div>
                  <div>
                    <strong>Valid Upto:</strong> {record.puccValidUpto}
                  </div>
                </div>
              </div>

              {/* 5. Road Tax Status */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-heading font-bold text-sm text-slate-900">
                    <Receipt className="w-4 h-4 text-emerald-600" />
                    <span>Motor Vehicle Road Tax</span>
                  </div>
                  <StatusPill
                    label={record.roadTaxStatus === 'DUE' ? 'DUE' : 'PAID'}
                    tone={record.roadTaxStatus === 'DUE' ? 'warn' : 'good'}
                  />
                </div>
                <div className="text-xs text-slate-800 space-y-1">
                  <div>
                    <strong>Tax Paid Upto:</strong> {record.roadTaxPaidUpto}
                  </div>
                  <div>
                    <strong>Color / Type:</strong> {record.color}
                  </div>
                </div>
              </div>

              {/* 6. Hypothecation / Bank NOC */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-heading font-bold text-sm text-slate-900">
                    <Landmark className="w-4 h-4 text-emerald-600" />
                    <span>Hypothecation (Bank Loan)</span>
                  </div>
                  <StatusPill
                    label={record.hypothecationStatus === 'NONE' ? 'CLEAR' : 'HP ACTIVE'}
                    tone={record.hypothecationStatus === 'NONE' ? 'good' : 'warn'}
                  />
                </div>
                <div className="text-xs text-slate-800 space-y-1">
                  <div className="truncate">
                    <strong>Financier:</strong> {record.financierName}
                  </div>
                  <div>
                    <strong>Form 35 NOC:</strong>{' '}
                    {record.hypothecationStatus === 'NONE'
                      ? 'Not Required for Scrapping'
                      : 'Required before CoD issuance'}
                  </div>
                </div>
              </div>

              {/* 7. Blacklist & Pending e-Challan */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5 sm:col-span-2 lg:col-span-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-heading font-bold text-sm text-slate-900">
                    <FileWarning className="w-4 h-4 text-emerald-600" />
                    <span>RTO Blacklist &amp; Traffic e-Challan Clearance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusPill
                      label={record.blacklistStatus}
                      tone={record.blacklistStatus === 'CLEAR' ? 'good' : 'bad'}
                    />
                    <StatusPill
                      label={
                        record.pendingChallans > 0
                          ? `${record.pendingChallans} Pending Challan`
                          : 'Zero Challans'
                      }
                      tone={record.pendingChallans > 0 ? 'warn' : 'good'}
                    />
                  </div>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed">
                  {record.pendingChallans > 0
                    ? 'Pending traffic e-challans detected. Mervoxa’s RTO desk helps settle virtual court challans prior to VAHAN de-registration.'
                    : 'No theft/blacklist hold recorded. Vehicle is clear for Form 2B doorstep transfer, upfront IMPS payout, and instant CoD generation.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
