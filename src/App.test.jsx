import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

test('renders schedule sources and switches between calendar and exam analytics', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/Ders Programı/i);
  expect(titleElements.length).toBeGreaterThan(0);

  const sourceNav = screen.getByRole('navigation', { name: 'Program kaynağı' });
  expect(sourceNav).toBeInTheDocument();
  expect(within(sourceNav).getByRole('button', { name: 'Kurullar' })).toBeInTheDocument();
  expect(within(sourceNav).getByRole('button', { name: 'PDF yükle' })).toBeInTheDocument();
  expect(within(sourceNav).getByRole('button', { name: 'Excel' })).toBeInTheDocument();

  // Test switching to Exam Analytics view
  const analyticsTab = screen.getByRole('button', { name: 'Sınav analizi' });
  expect(analyticsTab).toBeInTheDocument();

  fireEvent.click(analyticsTab);

  // In Exam Analytics View
  expect(screen.getByText(/Soru Sayısı Dağılımı/i)).toBeInTheDocument();
  expect(screen.getByText(/Tahmini Not Simülatörü/i)).toBeInTheDocument();
  expect(screen.getByText(/Sınav Ağırlık Ayarları/i)).toBeInTheDocument();
  expect(screen.getAllByText(/Anatomi/i).length).toBeGreaterThan(0);

  // Switch back to Calendar View
  const calendarTab = screen.getByRole('button', { name: 'Takvim' });
  fireEvent.click(calendarTab);

  // Check ModernCalendarView elements
  expect(screen.getByText(/Takvim önizlemesi/i)).toBeInTheDocument();
  expect(screen.getByTitle(/Haftalık Ders Tablosu/i)).toBeInTheDocument();
  expect(screen.getByTitle(/Günlük Zaman Çizelgesi/i)).toBeInTheDocument();
  expect(screen.getByTitle(/Kurul Matrisi/i)).toBeInTheDocument();
  expect(screen.getByTitle(/Gruplu Ajanda Listesi/i)).toBeInTheDocument();

  // Test switching to Daily view
  const dailyBtn = screen.getByTitle(/Günlük Zaman Çizelgesi/i);
  fireEvent.click(dailyBtn);
  expect(screen.getAllByText(/Pazartesi/i).length).toBeGreaterThan(0);
  expect(screen.getAllByText(/Salı/i).length).toBeGreaterThan(0);

  // Test switching to Matrix view
  const matrixBtn = screen.getByTitle(/Kurul Matrisi/i);
  fireEvent.click(matrixBtn);
  expect(screen.getByText(/Program Günü/i)).toBeInTheDocument();

  // Test switching to Agenda view
  const agendaBtn = screen.getByTitle(/Gruplu Ajanda Listesi/i);
  fireEvent.click(agendaBtn);
});

test('switches the schedule interface between Turkish and English', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'English' }));

  expect(screen.getByText('Course Schedule')).toBeInTheDocument();
  expect(screen.getByText('Calendar')).toBeInTheDocument();
  expect(screen.getByText('Calendar preview')).toBeInTheDocument();
  expect(document.documentElement.lang).toBe('en');

  fireEvent.click(screen.getByRole('button', { name: 'Exam analysis' }));
  expect(screen.getByText(/Theory question distribution/)).toBeInTheDocument();
  expect(screen.getByText('Estimated grade simulator')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Turkish' }));
  expect(screen.getByText('Ders Programı')).toBeInTheDocument();
  expect(document.documentElement.lang).toBe('tr');
});

test('accepts a dropped Excel schedule', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Excel' }));

  const uploadLabel = screen.getByText(/Tıklayın veya dosyayı buraya bırakın/i).closest('label');
  const file = new File(['workbook'], 'schedule.xlsx', {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
  const dataTransfer = { files: [file], types: ['Files'] };

  fireEvent.dragEnter(uploadLabel, { dataTransfer });
  fireEvent.drop(uploadLabel, { dataTransfer });

  expect(screen.getByText(/schedule\.xlsx/i)).toBeInTheDocument();
});

