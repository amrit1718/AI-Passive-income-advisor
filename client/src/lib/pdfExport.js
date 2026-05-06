import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportPDF(elementId, filename = 'passive-income-plan.pdf') {
  const element = document.getElementById(elementId);
  if (!element) return;

  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#1A120B',
      scale: 2,
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    // Header
    pdf.setFillColor(26, 18, 11);
    pdf.rect(0, 0, pageWidth, pageHeight, 'F');

    pdf.setTextColor(213, 206, 163);
    pdf.setFontSize(22);
    pdf.setFont('helvetica', 'bold');
    pdf.text('AI Passive Income Advisor', pageWidth / 2, 15, { align: 'center' });

    pdf.setFontSize(10);
    pdf.setTextColor(158, 138, 120);
    pdf.text(`Generated on ${new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}`, pageWidth / 2, 22, { align: 'center' });

    // Content
    if (imgHeight <= pageHeight - 30) {
      pdf.addImage(imgData, 'PNG', 0, 28, imgWidth, imgHeight);
    } else {
      // Multi-page
      let yOffset = 0;
      let page = 0;
      while (yOffset < imgHeight) {
        if (page > 0) pdf.addPage();
        const srcY = (yOffset / imgHeight) * canvas.height;
        const srcH = Math.min(((pageHeight - 28) / imgHeight) * canvas.height, canvas.height - srcY);

        const pageCanvas = document.createElement('canvas');
        pageCanvas.width = canvas.width;
        pageCanvas.height = srcH;
        const ctx = pageCanvas.getContext('2d');
        ctx.drawImage(canvas, 0, srcY, canvas.width, srcH, 0, 0, canvas.width, srcH);

        pdf.addImage(pageCanvas.toDataURL('image/png'), 'PNG', 0, page === 0 ? 28 : 0, imgWidth, (srcH / canvas.height) * imgHeight);
        yOffset += pageHeight - (page === 0 ? 28 : 0);
        page++;
      }
    }

    pdf.save(filename);
  } catch (err) {
    console.error('PDF export failed:', err);
  }
}
