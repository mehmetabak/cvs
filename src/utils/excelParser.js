const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];

const normalizeHeader = (value) => String(value || '').trim().toLocaleUpperCase('tr-TR');

export function detectExcelHeaderRow(data) {
  return data.findIndex((row) => {
    const headers = (row || []).map(normalizeHeader);
    return headers.some((header) => ['GÜN', 'TARİH', 'DATE'].includes(header)) &&
      headers.some((header) => ['SAAT', 'TIME'].includes(header)) &&
      headers.some((header) => ['KONU', 'DERS', 'TOPIC', 'SUBJECT'].includes(header));
  });
}

export function parseExcelScheduleData(data, sheetName, mapping = null) {
  const headerRowIndex = mapping
    ? Number(mapping.headerRowIndex)
    : detectExcelHeaderRow(data);
  if (!Number.isInteger(headerRowIndex) || headerRowIndex < 0 || headerRowIndex >= data.length) {
    return { events: [], error: 'Excel formatı uyumsuz: başlık satırı bulunamadı.' };
  }

  const headers = (data[headerRowIndex] || []).map(normalizeHeader);
  const columnIndex = (key, aliases) => {
    if (mapping) {
      if (mapping[key] === '' || mapping[key] == null) return -1;
      const index = Number(mapping[key]);
      return Number.isInteger(index) && index >= 0 && index < headers.length ? index : -1;
    }
    return headers.findIndex((header) => aliases.includes(header));
  };
  const dateColumnIndex = columnIndex('dateColumnIndex', ['GÜN', 'TARİH', 'DATE']);
  const timeColumnIndex = columnIndex('timeColumnIndex', ['SAAT', 'TIME']);
  const topicColumnIndex = columnIndex('topicColumnIndex', ['KONU', 'DERS', 'TOPIC', 'SUBJECT']);
  const instructorColumnIndex = columnIndex('instructorColumnIndex', [
    'ÖĞRETİM ÜYESİ', 'ÖĞRETİM GÖREVLİSİ', 'INSTRUCTOR', 'LECTURER'
  ]);
  if (dateColumnIndex < 0 || timeColumnIndex < 0 || topicColumnIndex < 0) {
    return { events: [], error: 'Gün, saat ve konu sütunlarını eşleştirin.' };
  }

  let currentDate = null;
  const events = [];
  for (let rowIndex = headerRowIndex + 1; rowIndex < data.length; rowIndex++) {
    const row = data[rowIndex];
    if (!Array.isArray(row) || row.length === 0) continue;

    const parsedDate = parseScheduleDate(row[dateColumnIndex]);
    if (parsedDate) currentDate = parsedDate;
    if (!currentDate) continue;

    const timeSlot = String(row[timeColumnIndex] || '');
    const topic = String(row[topicColumnIndex] || '').trim();
    if (!timeSlot || !topic || topic.toLocaleUpperCase('tr-TR').includes('ÖĞLE ARASI')) continue;

    const match = timeSlot.match(/(\d{2}):(\d{2})\s*[-–]\s*(\d{2}):(\d{2})/);
    if (!match) continue;
    const [, startHour, startMinute, endHour, endMinute] = match;
    const instructor = instructorColumnIndex >= 0
      ? String(row[instructorColumnIndex] || '').trim()
      : '';
    const isExam = /s[ıi]nav|vize|final|b[üu]t[üu]nleme/i.test(topic);
    const isSelfStudy = /ba[gğ][ıi]ms[ıi]z/i.test(topic);
    let group = 'TÜM';
    if (/\b(G1|Grup 1)\b/i.test(topic)) group = 'G1';
    else if (/\b(G2|Grup 2)\b/i.test(topic)) group = 'G2';

    events.push({
      id: `excel-${events.length + 1}`,
      title: topic,
      instructor,
      type: isExam ? 'Sınav' : isSelfStudy ? 'Çalışma' : (topic.toLocaleLowerCase('tr-TR').includes('uygulama') ? 'U' : 'T'),
      day: DAYS[currentDate.getDay()],
      date: formatLocalDate(currentDate),
      startTime: `${startHour}:${startMinute}`,
      endTime: `${endHour}:${endMinute}`,
      group,
      isExam,
      isSelfStudy
    });
  }

  if (events.length === 0) {
    return { events, error: `"${sheetName}" için ders bulunamadı veya format uyumsuz.` };
  }
  return { events, error: '' };
}

function parseScheduleDate(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    const date = new Date(1899, 11, 30 + Math.floor(value));
    return isValidDate(date) ? date : null;
  }
  if (value instanceof Date && isValidDate(value)) {
    return new Date(value.getFullYear(), value.getMonth(), value.getDate());
  }
  if (typeof value !== 'string') return null;
  const isoMatch = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    const [, year, month, day] = isoMatch.map(Number);
    const date = new Date(year, month - 1, day);
    return isValidDate(date) && date.getDate() === day && date.getMonth() === month - 1
      ? date
      : null;
  }
  const match = value.trim().match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  if (!match) return null;
  const [, day, month, year] = match.map(Number);
  const date = new Date(year, month - 1, day);
  return isValidDate(date) && date.getDate() === day && date.getMonth() === month - 1
    ? date
    : null;
}

function isValidDate(date) {
  return date instanceof Date && Number.isFinite(date.getTime());
}

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
