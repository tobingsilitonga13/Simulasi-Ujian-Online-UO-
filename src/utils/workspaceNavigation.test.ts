import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterNestedNavGroups,
  formatWorkspaceStatusSummary,
  isValidWorkspacePanel,
  NESTED_APP_NAV_GROUPS,
  PORTAL_LAUNCHER_BARS,
  SIMULASI_WORKSPACE_PANELS,
  WORKSPACE_PANELS,
} from './workspaceNavigation';

test('PORTAL_LAUNCHER_BARS defines 6 focused main bars including karil & sitasi and privacy policy', () => {
  assert.equal(PORTAL_LAUNCHER_BARS.length, 6);
  assert.deepEqual(
    PORTAL_LAUNCHER_BARS.map((b) => b.id),
    ['simulasi', 'dokumen', 'drillbit', 'modul', 'karil', 'privasi']
  );
  for (const bar of PORTAL_LAUNCHER_BARS) {
    assert.ok(bar.shortLabel.trim().length > 0 && bar.shortLabel.length <= 12);
  }
});

test('SIMULASI_WORKSPACE_PANELS isolates Simulasi Ujian Online panels from standalone apps', () => {
  assert.equal(SIMULASI_WORKSPACE_PANELS.length, 6);
  assert.ok(SIMULASI_WORKSPACE_PANELS.some((p) => p.id === 'sumatif'));
  assert.ok(!SIMULASI_WORKSPACE_PANELS.some((p) => p.id === 'dokumen' || p.id === 'drillbit'));
});

test('WORKSPACE_PANELS defines 8 unique workspace panels with concise mobile and desktop labels', () => {
  assert.equal(WORKSPACE_PANELS.length, 8);
  const ids = new Set(WORKSPACE_PANELS.map((p) => p.id));
  assert.equal(ids.size, 8);
  for (const panel of WORKSPACE_PANELS) {
    assert.ok(panel.desktopLabel.trim().length > 0);
    assert.ok(panel.mobileLabel.trim().length > 0);
    assert.ok(panel.mobileLabel.length <= 10, `Mobile label "${panel.mobileLabel}" should stay compact`);
  }
});

test('isValidWorkspacePanel accepts known panels and rejects invalid values', () => {
  assert.equal(isValidWorkspacePanel('beranda'), true);
  assert.equal(isValidWorkspacePanel('matkul'), true);
  assert.equal(isValidWorkspacePanel('sumatif'), true);
  assert.equal(isValidWorkspacePanel('dokumen'), true);
  assert.equal(isValidWorkspacePanel('drillbit'), true);
  assert.equal(isValidWorkspacePanel('refleksi'), true);
  assert.equal(isValidWorkspacePanel('panduan'), true);
  assert.equal(isValidWorkspacePanel('pengembang'), true);
  assert.equal(isValidWorkspacePanel('unknown'), false);
  assert.equal(isValidWorkspacePanel(null), false);
});

test('formatWorkspaceStatusSummary formats prodi and semester selections clearly', () => {
  assert.equal(formatWorkspaceStatusSummary(null, null), 'Belum memilih Prodi');
  assert.equal(formatWorkspaceStatusSummary('PGSD', null), 'Prodi PGSD · Pilih Semester');
  assert.equal(formatWorkspaceStatusSummary('KEARSIPAN', 4), 'Prodi Kearsipan · Semester 4');
});

test('NESTED_APP_NAV_GROUPS includes Beranda, all 5 apps with nested children, and Kebijakan Privasi', () => {
  const ids = NESTED_APP_NAV_GROUPS.map((g) => g.id);
  assert.deepEqual(ids, ['beranda', 'simulasi', 'dokumen', 'drillbit', 'modul', 'karil', 'profil', 'privasi']);

  const simulasiGroup = NESTED_APP_NAV_GROUPS.find((g) => g.id === 'simulasi');
  assert.ok(simulasiGroup?.children?.some((c) => c.id === 'simulasi-sumatif'));

  const dokumenGroup = NESTED_APP_NAV_GROUPS.find((g) => g.id === 'dokumen');
  assert.equal(dokumenGroup?.children?.length, 7);

  const drillbitGroup = NESTED_APP_NAV_GROUPS.find((g) => g.id === 'drillbit');
  assert.equal(drillbitGroup?.children?.length, 2);

  const modulGroup = NESTED_APP_NAV_GROUPS.find((g) => g.id === 'modul');
  assert.ok(modulGroup?.children?.some((c) => c.id === 'modul-flashcard'));

  const karilGroup = NESTED_APP_NAV_GROUPS.find((g) => g.id === 'karil');
  assert.equal(karilGroup?.children?.length, 2);
});

test('filterNestedNavGroups filters child items cleanly and preserves full list when query is empty', () => {
  assert.equal(filterNestedNavGroups('').length, NESTED_APP_NAV_GROUPS.length);

  const parafraseMatch = filterNestedNavGroups('parafrase');
  assert.equal(parafraseMatch.length, 1);
  assert.equal(parafraseMatch[0].id, 'drillbit');
  assert.equal(parafraseMatch[0].children?.[0].id, 'drillbit-bantuan');

  const compressMatch = filterNestedNavGroups('kompres');
  assert.equal(compressMatch.length, 1);
  assert.equal(compressMatch[0].id, 'dokumen');
  assert.equal(compressMatch[0].children?.length, 3);
});

import { getHeaderAppTitle, shouldShowExamShortcutButton, shouldShowRelaxationMusic } from './workspaceNavigation';

test('shouldShowRelaxationMusic restricts player to Simulasi Ujian Online only', () => {
  assert.equal(shouldShowRelaxationMusic('home', 'launcher'), false);
  assert.equal(shouldShowRelaxationMusic('home', 'dokumen'), false);
  assert.equal(shouldShowRelaxationMusic('home', 'drillbit'), false);
  assert.equal(shouldShowRelaxationMusic('home', 'modul'), false);
  assert.equal(shouldShowRelaxationMusic('home', 'karil'), false);
  assert.equal(shouldShowRelaxationMusic('home', 'simulasi'), true);
  assert.equal(shouldShowRelaxationMusic('portal', 'simulasi'), true);
  assert.equal(shouldShowRelaxationMusic('exam', 'simulasi'), true);
  assert.equal(shouldShowRelaxationMusic('results', 'simulasi'), true);
});

test('shouldShowExamShortcutButton hides exam shortcut on launcher and non-exam apps', () => {
  assert.equal(shouldShowExamShortcutButton('launcher'), false);
  assert.equal(shouldShowExamShortcutButton('dokumen'), false);
  assert.equal(shouldShowExamShortcutButton('drillbit'), false);
  assert.equal(shouldShowExamShortcutButton('modul'), false);
  assert.equal(shouldShowExamShortcutButton('karil'), false);
  assert.equal(shouldShowExamShortcutButton('simulasi'), true);
});

test('getHeaderAppTitle hides top title on launcher home page and labels each sub-app', () => {
  assert.equal(getHeaderAppTitle('launcher'), null);
  assert.equal(
    getHeaderAppTitle('simulasi'),
    'Simulasi Ujian Online (UO) mandiri Universitas Terbuka'
  );
  assert.ok(getHeaderAppTitle('dokumen')?.includes('Alat Dokumen'));
  assert.ok(getHeaderAppTitle('drillbit')?.includes('Drillbit'));
  assert.ok(getHeaderAppTitle('modul')?.includes('Modul Ajar'));
  assert.ok(getHeaderAppTitle('karil')?.includes('Karil'));
});

import { shouldBypassWelcomeGate } from './workspaceNavigation';

test('shouldBypassWelcomeGate bypasses initial welcome panel only when autostart=1 is set', () => {
  assert.equal(shouldBypassWelcomeGate(''), false);
  assert.equal(shouldBypassWelcomeGate('?app=simulasi&panel=matkul'), false);
  assert.equal(shouldBypassWelcomeGate('?prodi=PGSD'), false);
  assert.equal(shouldBypassWelcomeGate('?autostart=1'), true);
  assert.equal(shouldBypassWelcomeGate('?prodi=PAI&autostart=1'), true);
});


