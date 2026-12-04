import { describe, expect, it } from 'vitest';
import { detectExcelHeaderRow, parseExcelScheduleData } from './excelParser';

describe('Excel schedule parser', () => {
  it('detects Turkish headers and parses both times correctly', () => {
    const rows = [
      ['Program'],
      ['GÜN', 'SAAT', 'KONU', 'ÖĞRETİM ÜYESİ'],
      ['01.09.2026', '08:30 - 10:15', 'Anatomi', 'Dr. Example']
    ];

    expect(detectExcelHeaderRow(rows)).toBe(1);
    expect(parseExcelScheduleData(rows, 'Sheet1').events[0]).toMatchObject({
      date: '2026-09-01',
      startTime: '08:30',
      endTime: '10:15',
      title: 'Anatomi',
      instructor: 'Dr. Example'
    });
  });

  it('parses an unfamiliar header row with explicit column mapping', () => {
    const result = parseExcelScheduleData([
      ['Takvim'],
      ['Tarih', 'Ders saati', 'Açıklama'],
      ['2026-09-02', '09:00 - 10:00', 'Fizyoloji']
    ], 'Custom', {
      headerRowIndex: 1,
      dateColumnIndex: 0,
      timeColumnIndex: 1,
      topicColumnIndex: 2,
      instructorColumnIndex: -1
    });

    expect(result.error).toBe('');
    expect(result.events[0]).toMatchObject({
      date: '2026-09-02',
      startTime: '09:00',
      endTime: '10:00',
      instructor: ''
    });
  });

  it('rejects invalid dates and missing required mappings', () => {
    expect(parseExcelScheduleData([
      ['GÜN', 'SAAT', 'KONU'],
      ['31.02.2026', '08:00 - 09:00', 'Anatomi']
    ], 'Invalid').events).toHaveLength(0);
    expect(parseExcelScheduleData([['Other']], 'No headers').error).toMatch(/başlık/i);
  });
});
