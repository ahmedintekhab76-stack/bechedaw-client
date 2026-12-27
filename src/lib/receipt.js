// Creates a PDF receipt in the browser
export async function receipt(order) {
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF();
  pdf.setFontSize(20);
  pdf.text('Bechedaw.com - Payment Receipt', 20, 25);
  pdf.setFontSize(11);
  const lines = [
    `Order ID: ${order._id}`,
    `Transaction ID: ${order.payment?.transactionId || '-'}`,
    `Item: ${order.listingTitle}`,
    `Amount: BDT ${order.amount}`,
    `Payment status: ${order.paymentStatus}`,
    `Buyer: ${order.buyer?.name || '-'}`,
    `Seller: ${order.seller?.businessName || order.seller?.name || '-'}`,
    `Date: ${new Date(order.createdAt).toLocaleDateString('en-GB')}`,
  ];
  lines.forEach((line, i) => pdf.text(pdf.splitTextToSize(line, 170), 20, 45 + i * 10));
  pdf.save(`receipt-${order._id}.pdf`);
}
