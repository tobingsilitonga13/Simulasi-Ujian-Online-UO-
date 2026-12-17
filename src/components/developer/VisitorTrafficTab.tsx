import React, { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Clock,
  Download,
  Globe,
  Monitor,
  Radio,
  Search,
  Smartphone,
  Tablet,
  Trash2,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  computeVisitorAnalyticsSummary,
  exportVisitorLogsToCsv,
  filterVisitorLogs,
  formatAppSectionLabel,
  VisitorDeviceType,
  VisitorLogEntry,
  VisitorTimeRangeFilter,
} from '../../utils/visitorAnalytics';
import {
  formatRelativeTimeIndonesian,
  formatSpecificIndonesianDateTime,
} from '../../utils/feedbackStorage';

interface VisitorTrafficTabProps {
  logs: VisitorLogEntry[];
  loading: boolean;
  nowTick: Date;
  deletingKey: string | null;
  onDeleteLog: (id: string) => Promise<void>;
  onBulkDeleteLogs: (ids: string[]) => Promise<void>;
}

const EVENT_TYPE_LABELS: Record<VisitorLogEntry['eventType'], string> = {
  visit: 'Masuk Portal',
  feature: 'Buka Sub-Aplikasi',
  exam: 'Mulai Simulasi Ujian',
};

export const VisitorTrafficTab: React.FC<VisitorTrafficTabProps> = ({
  logs,
  loading,
  nowTick,
  deletingKey,
  onDeleteLog,
  onBulkDeleteLogs,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [deviceFilter, setDeviceFilter] = useState<'all' | VisitorDeviceType>('all');
  const [timeRange, setTimeRange] = useState<VisitorTimeRangeFilter>('all');
  const [hideDeveloperTraffic, setHideDeveloperTraffic] = useState(false);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [clearingAll, setClearingAll] = useState(false);

  const nowMs = nowTick.getTime();

  const filteredLogs = useMemo(
    () =>
      filterVisitorLogs(logs, {
        searchQuery,
        deviceFilter,
        timeRange,
        hideDeveloperTraffic,
        nowMs,
      }),
    [logs, searchQuery, deviceFilter, timeRange, hideDeveloperTraffic, nowMs]
  );

  const summary = useMemo(
    () => computeVisitorAnalyticsSummary(filteredLogs, nowMs),
    [filteredLogs, nowMs]
  );

  const maxDailyHits = useMemo(
    () => Math.max(1, ...summary.dailyTrend.map((d) => d.hits)),
    [summary.dailyTrend]
  );

  const handleExportCsv = () => {
    const csv = exportVisitorLogsToCsv(filteredLogs);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `lalu-lintas-pengunjung-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const handleConfirmClearFiltered = async () => {
    if (filteredLogs.length === 0) return;
    setClearingAll(true);
    try {
      await onBulkDeleteLogs(filteredLogs.map((l) => l.id));
      setConfirmClearAll(false);
    } finally {
      setClearingAll(false);
    }
  };

  return (
    <div data-testid="visitor-traffic-tab" className="space-y-5">
      {/* Header Strip */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
              Pemantauan Lalu Lintas Pengunjung
            </h3>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
              <Radio className="w-3 h-3" aria-hidden="true" />
              <span>Real-Time Cloud</span>
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">
            Pantau jumlah pengunjung unik, identitas peserta, merk HP/laptop, browser, sumber rujukan, dan fitur yang diakses.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="visitor-export-csv-btn"
            disabled={filteredLogs.length === 0}
            onClick={handleExportCsv}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ekspor CSV ({filteredLogs.length})</span>
          </button>

          {filteredLogs.length > 0 && !confirmClearAll && (
            <button
              type="button"
              data-testid="visitor-clear-request-btn"
              onClick={() => setConfirmClearAll(true)}
              className="px-3 py-2 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-800 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bersihkan Log</span>
            </button>
          )}

          {confirmClearAll && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={clearingAll}
                data-testid="visitor-clear-confirm-btn"
                onClick={handleConfirmClearFiltered}
                className="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {clearingAll ? 'Menghapus...' : `Ya, Hapus ${filteredLogs.length} Log`}
              </button>
              <button
                type="button"
                disabled={clearingAll}
                onClick={() => setConfirmClearAll(false)}
                className="px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              Pengunjung Unik
            </p>
            <Users className="w-4 h-4 text-[#003B8E]" aria-hidden="true" />
          </div>
          <p
            data-testid="visitor-kpi-unique"
            className="font-mono-tabular text-2xl font-extrabold text-slate-900 mt-1"
          >
            {summary.uniqueVisitors}
          </p>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {summary.namedVisitorsCount} teridentifikasi nama mahasiswa
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              Total Aktivitas Kunjungan
            </p>
            <Activity className="w-4 h-4 text-sky-600" aria-hidden="true" />
          </div>
          <p
            data-testid="visitor-kpi-hits"
            className="font-mono-tabular text-2xl font-extrabold text-slate-900 mt-1"
          >
            {summary.totalHits}
          </p>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {summary.hitsLast24Hours} aktivitas dalam 24 jam terakhir
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              Aktif 15 Menit Terakhir
            </p>
            <UserCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
          </div>
          <p
            data-testid="visitor-kpi-active-15m"
            className="font-mono-tabular text-2xl font-extrabold text-emerald-700 mt-1"
          >
            {summary.activeLast15Min}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Pengunjung aktif baru saja
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
              Fitur Paling Diminati
            </p>
            <BarChart3 className="w-4 h-4 text-amber-600" aria-hidden="true" />
          </div>
          <p className="text-base font-extrabold text-slate-900 mt-1.5 truncate">
            {summary.topSection?.label ?? 'Belum ada data'}
          </p>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {summary.topSection ? `${summary.topSection.count} kali diakses` : 'Menunggu kunjungan'}
          </p>
        </div>
      </div>

      {/* Breakdown Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* 7-Day Traffic Trend */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
              Tren Kunjungan 7 Hari
            </h4>
            <span className="text-[11px] text-slate-500">Hits / Hari</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5 items-end h-28 pt-3">
            {summary.dailyTrend.map((day) => {
              const heightPct = day.hits > 0 ? Math.max(14, Math.round((day.hits / maxDailyHits) * 100)) : 6;
              return (
                <div key={day.dateKey} className="flex flex-col items-center gap-1 h-full justify-end">
                  <span className="font-mono-tabular text-[10px] font-bold text-slate-700">
                    {day.hits}
                  </span>
                  <div className="w-full flex-1 flex items-end">
                    <div
                      title={`${day.label}: ${day.hits} kunjungan (${day.uniqueVisitors} unik)`}
                      className={`w-full rounded-t-md transition-all ${
                        day.hits > 0 ? 'bg-[#003B8E]' : 'bg-slate-200'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="font-mono-tabular text-[10px] text-slate-500">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Popular Sub-apps & Sections */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2.5">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
            Halaman &amp; Fitur Dikunjungi
          </h4>
          {summary.sectionBreakdown.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">Belum ada riwayat halaman.</p>
          ) : (
            <div className="space-y-2">
              {summary.sectionBreakdown.slice(0, 5).map((item) => (
                <div key={item.section} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800 truncate pr-2">{item.label}</span>
                    <span className="font-mono-tabular font-semibold text-slate-600 shrink-0">
                      {item.count} ({item.percent}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-600"
                      style={{ width: `${Math.max(4, item.percent)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Device & Browser Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
            Perangkat &amp; Browser
          </h4>
          <div className="space-y-2">
            {summary.deviceBreakdown.map((item) => (
              <div key={item.device} className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-slate-700">
                  {item.device === 'Mobile' ? (
                    <Smartphone className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  ) : item.device === 'Tablet' ? (
                    <Tablet className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                  ) : (
                    <Monitor className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                  )}
                  <span>{item.device}</span>
                </span>
                <span className="font-mono-tabular font-semibold text-slate-600">
                  {item.count} ({item.percent}%)
                </span>
              </div>
            ))}
          </div>

          {summary.brandBreakdown.length > 0 && (
            <div className="pt-2 border-t border-slate-100 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Merk HP / Laptop
              </p>
              <div className="flex flex-wrap gap-1.5">
                {summary.brandBreakdown.map((item) => (
                  <span
                    key={item.brand}
                    className="px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-[#003B8E] text-[11px] font-bold font-mono-tabular"
                  >
                    {item.brand}: {item.count}
                  </span>
                ))}
              </div>
            </div>
          )}

          {summary.browserBreakdown.length > 0 && (
            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
              {summary.browserBreakdown.map((b) => (
                <span
                  key={b.browser}
                  className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-bold font-mono-tabular"
                >
                  {b.browser}: {b.count}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="lg:col-span-2 relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              data-testid="visitor-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama mahasiswa, merk HP/laptop, ID pengunjung, fitur, OS, browser..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <select
            aria-label="Filter rentang waktu kunjungan"
            data-testid="visitor-timerange-select"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as VisitorTimeRangeFilter)}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer"
          >
            <option value="all">Semua Waktu</option>
            <option value="today">Hari Ini</option>
            <option value="7d">7 Hari Terakhir</option>
            <option value="30d">30 Hari Terakhir</option>
          </select>

          <select
            aria-label="Filter jenis perangkat"
            data-testid="visitor-device-select"
            value={deviceFilter}
            onChange={(e) => setDeviceFilter(e.target.value as 'all' | VisitorDeviceType)}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer"
          >
            <option value="all">Semua Perangkat</option>
            <option value="Mobile">Mobile (HP)</option>
            <option value="Desktop">Desktop / Laptop</option>
            <option value="Tablet">Tablet</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
            <input
              type="checkbox"
              data-testid="visitor-hide-dev-checkbox"
              checked={hideDeveloperTraffic}
              onChange={(e) => setHideDeveloperTraffic(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-[#002868] focus:ring-[#002868]"
            />
            <span>Sembunyikan kunjungan akun Pengembang</span>
          </label>
          <span className="text-xs text-slate-500 font-mono-tabular">
            Menampilkan {filteredLogs.length} dari {logs.length} log tercatat
          </span>
        </div>
      </div>

      {/* Visitor Traffic Feed */}
      {loading ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-600">
          Menghubungkan ke stream lalu lintas pengunjung...
        </div>
      ) : filteredLogs.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-600">
          Belum ada catatan lalu lintas pengunjung yang sesuai dengan filter saat ini.
        </div>
      ) : (
        <div
          data-testid="visitor-logs-list"
          className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-200 overflow-hidden"
        >
          {filteredLogs.map((entry) => {
            const visitCount = summary.visitorVisitCounts[entry.visitorKey] ?? 1;
            const visitedTs = Date.parse(entry.visitedAt);
            const isRecent = !Number.isNaN(visitedTs) && nowMs - visitedTs <= 15 * 60_000;
            const isDeleting = deletingKey === `visitor:${entry.id}`;
            const visitorLabel = entry.displayName.trim()
              ? entry.displayName.trim()
              : `Pengunjung #${entry.visitorKey.slice(-4)}`;

            return (
              <div
                key={entry.id}
                data-testid={`visitor-log-row-${entry.id}`}
                className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                      {entry.deviceType === 'Mobile' ? (
                        <Smartphone className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      ) : entry.deviceType === 'Tablet' ? (
                        <Tablet className="w-3.5 h-3.5 text-indigo-700" aria-hidden="true" />
                      ) : (
                        <Monitor className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                      )}
                    </span>

                    <span className="text-sm font-extrabold text-slate-900">
                      {visitorLabel}
                    </span>

                    <span className="font-mono-tabular text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {entry.visitorKey}
                    </span>

                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                        visitCount > 1
                          ? 'bg-sky-50 text-sky-800 border border-sky-200'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {visitCount > 1 ? `Kembali ${visitCount}×` : 'Baru'}
                    </span>

                    {entry.visitorType === 'pengembang' && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
                        Pengembang
                      </span>
                    )}

                    {isRecent && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                        <span>Baru Saja</span>
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                    <span className="font-bold text-[#003B8E]">
                      {formatAppSectionLabel(entry.appSection)}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span>{EVENT_TYPE_LABELS[entry.eventType]}</span>
                    <span className="text-slate-400">·</span>
                    <span>
                      <strong
                        data-testid={`visitor-device-brand-${entry.id}`}
                        className="font-bold text-slate-800"
                      >
                        {entry.deviceBrand}
                      </strong>{' '}
                      · {entry.deviceType} ({entry.osName} · {entry.browserName} · {entry.screenSize})
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Globe className="w-3 h-3 text-slate-400" aria-hidden="true" />
                      <span>Sumber: {entry.referrerHost}</span>
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 font-mono-tabular">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    <span>
                      {formatRelativeTimeIndonesian(entry.visitedAt, nowTick)} ·{' '}
                      {formatSpecificIndonesianDateTime(entry.visitedAt)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-end shrink-0">
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => onDeleteLog(entry.id)}
                    aria-label={`Hapus log kunjungan ${visitorLabel}`}
                    className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 text-slate-500 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
