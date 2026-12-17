import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContextualCheckinGreeting,
  buildFirestoreBirthdayWishPayload,
  buildFirestoreCheckinPayload,
  createBirthdayWishEntry,
  createInitialCheckinEntry,
  DAILY_GAUL_MOTIVATIONS,
  formatIndonesianFullDate,
  getDailyGaulMotivation,
  getDeveloperBirthdayGreeting,
  getIndonesianDayName,
  getIndonesianTimeGreeting,
  isDeveloperBirthday,
  validateBirthdayWishInput,
  validateInitialCheckin,
} from './welcomeCheckin';

test('getDailyGaulMotivation updates automatically across different days and stays consistent within the same day', () => {
  const monMorning = new Date(2026, 11, 14, 8, 0, 0); // Senin, 14 Des 2026
  const monNight = new Date(2026, 11, 14, 22, 30, 0);
  const tueMorning = new Date(2026, 11, 15, 8, 0, 0); // Selasa, 15 Des 2026

  const m1 = getDailyGaulMotivation(monMorning);
  const m2 = getDailyGaulMotivation(monNight);
  const t1 = getDailyGaulMotivation(tueMorning);

  assert.equal(m1.dateKey, '2026-12-14');
  assert.equal(m1.quote, m2.quote);
  assert.equal(m1.index, m2.index);
  assert.notEqual(m1.index, t1.index);
  assert.notEqual(m1.quote, t1.quote);
  assert.ok(DAILY_GAUL_MOTIVATIONS.length >= 30);
});

test('getIndonesianTimeGreeting and getIndonesianDayName match exact time windows and Indonesian weekdays', () => {
  assert.equal(getIndonesianTimeGreeting(new Date(2026, 11, 14, 7, 15)), 'Selamat Pagi');
  assert.equal(getIndonesianTimeGreeting(new Date(2026, 11, 14, 12, 30)), 'Selamat Siang');
  assert.equal(getIndonesianTimeGreeting(new Date(2026, 11, 14, 16, 0)), 'Selamat Sore');
  assert.equal(getIndonesianTimeGreeting(new Date(2026, 11, 14, 20, 45)), 'Selamat Malam');
  assert.equal(getIndonesianTimeGreeting(new Date(2026, 11, 14, 1, 20)), 'Selamat Malam');

  assert.equal(getIndonesianDayName(new Date(2026, 11, 14)), 'Senin');
  assert.equal(getIndonesianDayName(new Date(2026, 11, 17)), 'Kamis');
  assert.equal(formatIndonesianFullDate(new Date(2026, 11, 17)), 'Kamis, 17 Desember 2026');
});

test('buildContextualCheckinGreeting adapts to name, mood, weekday, time of day, and visit frequency', () => {
  const mondayMorning = new Date(2026, 11, 14, 8, 30);
  const greeting = buildContextualCheckinGreeting({
    studentName: 'Tarisa Fitri',
    mood: 'bersyukur',
    visitCount: 2,
    now: mondayMorning,
  });
  assert.match(greeting, /^Selamat Pagi Tarisa Fitri,/);
  assert.match(greeting, /bersyukur di hari Senin ini/);
  assert.match(greeting, /berkunjung lagi ke sini, semoga dalam keberkahan ya 😀/);

  const thursdayNight = new Date(2026, 11, 17, 20, 0);
  const worriedGreeting = buildContextualCheckinGreeting({
    studentName: 'Budi',
    mood: 'bingung',
    visitCount: 1,
    now: thursdayNight,
  });
  assert.match(worriedGreeting, /^Selamat Malam Budi,/);
  assert.match(worriedGreeting, /bingung di hari Kamis ini/);
  assert.doesNotMatch(worriedGreeting, /keberkahan/);

  const happyGreeting = buildContextualCheckinGreeting({
    studentName: 'Sari',
    mood: 'bahagia',
    visitCount: 2,
    now: thursdayNight,
  });
  assert.notEqual(happyGreeting.split('? ').pop(), worriedGreeting.split('? ').pop());
});

test('validateInitialCheckin and buildFirestoreCheckinPayload enforce bounds and clean output', () => {
  const badMood = validateInitialCheckin({
    studentName: 'Tarisa Fitri',
    mood: null,
    reflectionAnswer: 'Banyak berkah',
  });
  assert.equal(badMood.valid, false);

  const shortAnswer = validateInitialCheckin({
    studentName: 'Tarisa Fitri',
    mood: 'bersyukur',
    reflectionAnswer: 'ok',
  });
  assert.equal(shortAnswer.valid, false);

  const ok = validateInitialCheckin({
    studentName: '  Tarisa Fitri  ',
    mood: 'bersyukur',
    reflectionAnswer: '  Kesehatan dan kelancaran kuliah hari ini  ',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.trimmedName, 'Tarisa Fitri');

  const entry = createInitialCheckinEntry({
    visitorKey: 'V-1234',
    studentName: 'Tarisa Fitri',
    mood: 'bersyukur',
    promptMessage: 'Selamat Pagi Tarisa Fitri...',
    reflectionAnswer: 'Keluarga sehat walafiat',
    deviceBrand: 'Samsung Galaxy A55',
  });
  const payload = buildFirestoreCheckinPayload(entry);
  assert.equal(payload.visitorKey, 'V-1234');
  assert.equal(payload.mood, 'bersyukur');
  assert.equal(payload.deviceBrand, 'Samsung Galaxy A55');
});

test('isDeveloperBirthday triggers exclusively on May 13 across years and birthday wish validation works cleanly', () => {
  assert.equal(isDeveloperBirthday(new Date(2026, 4, 13, 0, 1)), true);
  assert.equal(isDeveloperBirthday(new Date(2029, 4, 13, 23, 59)), true);
  assert.equal(isDeveloperBirthday(new Date(2026, 4, 12, 23, 59)), false);
  assert.equal(isDeveloperBirthday(new Date(2026, 4, 14, 0, 0)), false);
  assert.equal(isDeveloperBirthday(new Date(2026, 11, 17, 10, 0)), false);

  const greeting = getDeveloperBirthdayGreeting(2026);
  assert.match(greeting.headline, /Mr\. T/);
  assert.equal(greeting.dateBadge, '13 Mei 2026');
  assert.ok(greeting.prayers.length > 40);

  const badWish = validateBirthdayWishInput({ senderName: 'A', wishMessage: 'HBD!' });
  assert.equal(badWish.valid, false);

  const okWish = validateBirthdayWishInput({
    senderName: '  Tarisa Fitri ',
    wishMessage: '  Selamat ulang tahun Mr. T, semoga sehat selalu dan penuh berkah!  ',
  });
  assert.equal(okWish.valid, true);
  assert.equal(okWish.trimmedName, 'Tarisa Fitri');

  const wishEntry = createBirthdayWishEntry({
    senderName: okWish.trimmedName,
    wishMessage: okWish.trimmedWish,
    now: new Date(2026, 4, 13, 9, 30),
  });
  const wishPayload = buildFirestoreBirthdayWishPayload(wishEntry);
  assert.equal(wishPayload.senderName, 'Tarisa Fitri');
  assert.equal(wishPayload.birthdayYear, 2026);
  assert.match(wishPayload.wishMessage, /Selamat ulang tahun Mr\. T/);
});
