'use client';

import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

export interface LocationValue {
  state: string;
  district: string;
  city: string;
}

export const EMPTY_LOCATION: LocationValue = { state: '', district: '', city: '' };

/** { "Haryana": { "Gurugram": ["Gurugram", "Manesar", ...] } } */
type LocationTree = Record<string, Record<string, string[]>>;

/* public/data/india-locations.json — 36 states/UTs, 763 districts, 7,366
   cities & towns. Built from the GeoNames India dump (geonames.org), which is
   licensed CC BY 4.0 and therefore requires a visible attribution somewhere on
   the site. */

/* The dataset is ~97 KB, so it is kept out of the JS bundle and fetched on
   demand. Module-level cache keeps it to one request per page load even if
   several forms mount. */
let cache: LocationTree | null = null;
let inflight: Promise<LocationTree> | null = null;

function loadLocations(): Promise<LocationTree> {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetch('/data/india-locations.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: LocationTree) => {
        cache = data;
        return data;
      })
      .catch((err) => {
        inflight = null;
        throw err;
      });
  }
  return inflight;
}

interface LocationSelectProps {
  value: LocationValue;
  onChange: (next: LocationValue) => void;
  /** Set false while the host form is hidden so nothing is fetched early. */
  active?: boolean;
  required?: boolean;
  labelClassName?: string;
  selectClassName?: string;
}

export default function LocationSelect({
  value,
  onChange,
  active = true,
  required = false,
  labelClassName = 'block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1',
  selectClassName = 'w-full bg-slate-50 border border-slate-300 text-slate-900 rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold focus:outline-none focus:border-emerald-600 disabled:opacity-60 disabled:cursor-not-allowed',
}: LocationSelectProps) {
  const [tree, setTree] = useState<LocationTree | null>(cache);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!active || tree) return;
    let cancelled = false;
    loadLocations()
      .then((data) => {
        if (!cancelled) setTree(data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [active, tree]);

  const states = tree ? Object.keys(tree) : [];
  const districts = tree && value.state ? Object.keys(tree[value.state] ?? {}) : [];
  const cities =
    tree && value.state && value.district ? tree[value.state]?.[value.district] ?? [] : [];

  /* Network failed: fall back to a free-text field so the form still submits. */
  if (failed) {
    return (
      <div>
        <label className={labelClassName}>City / Location</label>
        <input
          type="text"
          required={required}
          placeholder="e.g. Gurugram, Haryana"
          value={value.city}
          onChange={(e) => onChange({ ...value, city: e.target.value })}
          className={selectClassName}
        />
        <p className="mt-1 text-[11px] text-amber-700">
          Could not load the location list &mdash; please type your city.
        </p>
      </div>
    );
  }

  const loading = !tree;

  return (
    <div className="space-y-3">
      <div>
        <label className={labelClassName}>
          State / UT {required && <span className="text-emerald-600">*</span>}
        </label>
        <select
          required={required}
          disabled={loading}
          value={value.state}
          onChange={(e) => onChange({ state: e.target.value, district: '', city: '' })}
          className={selectClassName}
        >
          <option value="">{loading ? 'Loading locations…' : 'Select state / UT'}</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className={labelClassName}>
            District {required && <span className="text-emerald-600">*</span>}
          </label>
          <select
            required={required}
            disabled={loading || !value.state}
            value={value.district}
            onChange={(e) => onChange({ ...value, district: e.target.value, city: '' })}
            className={selectClassName}
          >
            <option value="">{value.state ? 'Select district' : 'Select state first'}</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClassName}>
            City / Town {required && <span className="text-emerald-600">*</span>}
          </label>
          <select
            required={required}
            disabled={loading || !value.district}
            value={value.city}
            onChange={(e) => onChange({ ...value, city: e.target.value })}
            className={selectClassName}
          >
            <option value="">{value.district ? 'Select city / town' : 'Select district first'}</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && (
        <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
          <Loader2 className="w-3 h-3 animate-spin" />
          Loading all Indian states, districts &amp; cities…
        </p>
      )}
    </div>
  );
}

/** "Manesar, Gurugram, Haryana" — handy for submission payloads. */
export function formatLocation(v: LocationValue): string {
  return [v.city, v.district, v.state].filter(Boolean).join(', ');
}
