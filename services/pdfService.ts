
import { CartItemType } from '../types';

// This lets TypeScript know about the jspdf global variables from the CDN scripts
declare global {
  interface Window {
    jspdf: any;
  }
}

export const generateBillPdf = (items: CartItemType[], customerName: string) => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const now = new Date();
  const date = now.toLocaleDateString('en-CA'); // YYYY-MM-DD
  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  // Header
  doc.setFontSize(26);
  doc.setFont('helvetica', 'bold');
  doc.text('CROWN CAFE', doc.internal.pageSize.getWidth() / 2, 20, { align: 'center' });
  
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Date: ${date}`, 20, 40);
  doc.text(`Time: ${time}`, doc.internal.pageSize.getWidth() - 20, 40, { align: 'right' });
  if (customerName) {
    doc.text(`Customer: ${customerName}`, 20, 48);
  }

  // Items Table
  const tableColumn = ["#", "Item", "Price", "Qty", "Amount"];
  const tableRows: (string|number)[][] = [];

  items.forEach((item, index) => {
    const itemData = [
      index + 1,
      item.name,
      `Rs. ${item.price.toFixed(2)}`,
      item.quantity,
      `Rs. ${(item.price * item.quantity).toFixed(2)}`
    ];
    tableRows.push(itemData);
  });

  doc.autoTable({
    head: [tableColumn],
    body: tableRows,
    startY: 55,
    theme: 'striped',
    headStyles: { fillColor: [133, 94, 66] }, // Amber-800
    styles: { font: 'helvetica', fontSize: 10 },
  });

  const finalY = (doc as any).lastAutoTable.finalY;

  // Total
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Total Amount:', 140, finalY + 15, { align: 'right' });
  doc.text(`Rs. ${totalAmount.toFixed(2)}`, doc.internal.pageSize.getWidth() - 20, finalY + 15, { align: 'right' });

  // Footer
  doc.setFontSize(12);
  doc.setFont('helvetica', 'italic');
  doc.text('Thank you for visiting Crown Cafe!', doc.internal.pageSize.getWidth() / 2, finalY + 35, { align: 'center' });
  doc.text('Visit us again soon!', doc.internal.pageSize.getWidth() / 2, finalY + 42, { align: 'center' });
  
  doc.save(`crown-cafe-bill-${date}.pdf`);
};
