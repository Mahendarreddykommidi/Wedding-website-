import { jsPDF } from 'jspdf';
import type { Language } from './weddingLogic';

export function downloadWeddingInvitationPdf(lang: Language): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();

  // Warm ivory parchment background
  doc.setFillColor(250, 247, 242);
  doc.rect(0, 0, width, height, 'F');

  // Outer maroon hairline frame & inner temple gold frame
  doc.setDrawColor(107, 29, 47);
  doc.setLineWidth(2);
  doc.rect(28, 28, width - 56, height - 56);

  doc.setDrawColor(182, 138, 45);
  doc.setLineWidth(1);
  doc.rect(36, 36, width - 72, height - 72);

  // Corner gold accents
  const corners = [
    [44, 44],
    [width - 44, 44],
    [44, height - 44],
    [width - 44, height - 44],
  ];
  doc.setFillColor(182, 138, 45);
  for (const [cx, cy] of corners) {
    doc.circle(cx, cy, 4, 'F');
  }

  // Note: Standard built-in PDF fonts support Latin script cleanly.
  // For Telugu mode we include bilingual Sanskrit/Telugu-transliterated + English auspicious details
  // so every character renders crisply without missing glyphs in standard PDF viewers.
  doc.setTextColor(182, 138, 45);
  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.text('Om Sri Ganeshaya Namah  ·  Subha Vivaha Mahotsavam', width / 2, 86, { align: 'center' });

  doc.setTextColor(107, 29, 47);
  doc.setFont('times', 'bold');
  doc.setFontSize(28);
  doc.text('SUBHA VIVAHA PATRIKA', width / 2, 130, { align: 'center' });

  doc.setFont('times', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(97, 82, 75);
  doc.text('FOREVER TOGETHER  ·  MANA PELLI VEDUKA', width / 2, 154, { align: 'center' });

  // Divider line
  doc.setDrawColor(182, 138, 45);
  doc.setLineWidth(0.75);
  doc.line(130, 174, width - 130, 174);

  // Families invitation lead
  doc.setTextColor(34, 24, 20);
  doc.setFont('times', 'normal');
  doc.setFontSize(12.5);
  const lead =
    lang === 'te'
      ? 'Smt. Lakshmi & Sri Narayana Rao (Bride Parents) and Smt. Padmavathi & Sri Venkateswara Rao (Groom Parents) cordially invite you with family and friends to bless the auspicious wedding of'
      : 'Smt. Lakshmi & Sri Narayana Rao (Bride\'s Parents) along with Smt. Padmavathi & Sri Venkateswara Rao (Groom\'s Parents) cordially invite you to grace the auspicious wedding ceremony of';
  const wrappedLead = doc.splitTextToSize(lead, width - 140);
  doc.text(wrappedLead, width / 2, 212, { align: 'center', lineHeightFactor: 1.5 });

  // Bride & Groom Names
  doc.setTextColor(107, 29, 47);
  doc.setFont('times', 'bold');
  doc.setFontSize(32);
  doc.text('Ananya', width / 2, 300, { align: 'center' });

  doc.setTextColor(97, 82, 75);
  doc.setFont('times', 'italic');
  doc.setFontSize(12);
  doc.text('Daughter of Smt. Lakshmi & Sri Narayana Rao', width / 2, 322, { align: 'center' });

  doc.setTextColor(182, 138, 45);
  doc.setFont('times', 'italic');
  doc.setFontSize(18);
  doc.text('&', width / 2, 356, { align: 'center' });

  doc.setTextColor(107, 29, 47);
  doc.setFont('times', 'bold');
  doc.setFontSize(32);
  doc.text('Arjun', width / 2, 392, { align: 'center' });

  doc.setTextColor(97, 82, 75);
  doc.setFont('times', 'italic');
  doc.setFontSize(12);
  doc.text('Son of Smt. Padmavathi & Sri Venkateswara Rao', width / 2, 414, { align: 'center' });

  // Ceremony Box
  doc.setFillColor(243, 236, 225);
  doc.setDrawColor(182, 138, 45);
  doc.roundedRect(72, 452, width - 144, 190, 8, 8, 'FD');

  doc.setTextColor(107, 29, 47);
  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.text('AUSPICIOUS MUHURTHAM & VENUE', width / 2, 484, { align: 'center' });

  doc.setTextColor(34, 24, 20);
  doc.setFont('times', 'normal');
  doc.setFontSize(12.5);
  doc.text('Date: Sunday, February 14, 2027 (Magha Shukla Ashtami)', width / 2, 516, { align: 'center' });
  doc.text('Sumuhurtham: 09:42 AM  ·  Vrishabha Lagnam', width / 2, 540, { align: 'center' });
  doc.text('Venue: Rajwada Heritage Mandapam, Taj Falaknuma Courtyard', width / 2, 568, { align: 'center' });
  doc.text('Engine Bowli, Falaknuma, Hyderabad, Telangana 500053', width / 2, 590, { align: 'center' });
  doc.text('Followed by Traditional Vivaha Bhojanam & Evening Reception (07:00 PM)', width / 2, 618, { align: 'center' });

  // Closing blessing
  doc.setTextColor(97, 82, 75);
  doc.setFont('times', 'italic');
  doc.setFontSize(12);
  doc.text(
    'Your gracious presence and heartfelt blessings are our greatest gift.',
    width / 2,
    696,
    { align: 'center' }
  );

  doc.setTextColor(107, 29, 47);
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.text('Hospitality Desk: +91 98480 55110  ·  concierge@ananyaarjun2027.com', width / 2, 742, {
    align: 'center',
  });

  doc.save('Ananya-Arjun-Wedding-Invitation-2027.pdf');
}
