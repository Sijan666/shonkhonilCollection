import { jsPDF } from "jspdf";

const PAYMENT_LABELS = {
  cod: "Cash on Delivery",
  bkash: "bKash",
  nagad: "Nagad",
  card: "Credit / Debit Card",
};

function formatPdfPrice(amount) {
  const numericAmount = Number(amount || 0);
  return `BDT ${numericAmount.toLocaleString("en-US")}`;
}

function formatPdfDateTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "N/A";
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function loadLogoImage() {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(null);
      return;
    }

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || 102;
        canvas.height = img.naturalHeight || 57;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL("image/png"),
          width: canvas.width,
          height: canvas.height,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = "/images/logo.png";
  });
}

export async function downloadInvoicePdf(order) {
  if (!order) {
    return;
  }

  const logo = await loadLogoImage();

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  const rightEdge = pageWidth - margin;

  // Luxury Dark-Navy Header Band
  doc.setFillColor(9, 27, 54);
  doc.rect(0, 0, pageWidth, 44, "F");

  if (logo?.dataUrl) {
    const logoHeight = 12;
    const logoWidth = logoHeight * (logo.width / logo.height);
    doc.addImage(logo.dataUrl, "PNG", margin, 7, logoWidth, logoHeight);
  }

  doc.setTextColor(113, 213, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("OFFICIAL ATELIER INVOICE", margin, 24);

  doc.setTextColor(226, 232, 240);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("Road 11, Banani, Dhaka-1213, Bangladesh", margin, 30.5);
  doc.text("+880 1700-000000  |  concierge@shonkhonil.com", margin, 35.5);

  // Header Right: Invoice Metadata
  doc.setTextColor(113, 213, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("OFFICIAL INVOICE", rightEdge, 14, { align: "right" });

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(`Invoice ID: ${order.id || "N/A"}`, rightEdge, 21, {
    align: "right",
  });

  doc.setTextColor(203, 213, 225);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(`Date: ${formatPdfDateTime(order.createdAt)}`, rightEdge, 27, {
    align: "right",
  });

  doc.setTextColor(113, 213, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text(`Status: ${order.status || "Confirmed"}`, rightEdge, 33, {
    align: "right",
  });

  // Customer & Dispatch Metadata Box
  const customerName = order.customer?.fullName || order.customerName || "Guest";
  const customerPhone = order.customer?.phone || order.customerPhone || "";
  const customerEmail = order.customer?.email || order.customerEmail || "";
  const district = order.shippingAddress?.district || "";
  const area = order.shippingAddress?.area || "";
  const streetAddress = order.shippingAddress?.streetAddress || "";
  const deliveryNote = order.shippingAddress?.deliveryNote || "";
  const fullAddress = [streetAddress, area, district]
    .filter(Boolean)
    .join(", ");

  const addressLines = doc.splitTextToSize(fullAddress || "N/A", 92);
  const noteLines = deliveryNote
    ? doc.splitTextToSize(`Note: ${deliveryNote}`, 92)
    : [];

  let leftHeight = 14 + (customerPhone ? 5 : 0) + (customerEmail ? 5 : 0);
  leftHeight += addressLines.length * 4.5 + noteLines.length * 4.5 + 8;
  const metaBoxHeight = Math.max(38, leftHeight);
  const metaBoxTop = 52;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(220, 228, 236);
  doc.roundedRect(margin, metaBoxTop, contentWidth, metaBoxHeight, 3, 3, "FD");

  let leftY = metaBoxTop + 7;
  doc.setTextColor(39, 150, 180);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("BILLED & DELIVERED TO", margin + 5, leftY);

  leftY += 6;
  doc.setTextColor(9, 27, 54);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text(customerName, margin + 5, leftY);

  doc.setTextColor(51, 65, 85);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);

  if (customerPhone) {
    leftY += 5;
    doc.text(customerPhone, margin + 5, leftY);
  }
  if (customerEmail) {
    leftY += 5;
    doc.text(customerEmail, margin + 5, leftY);
  }

  leftY += 5;
  doc.text(addressLines, margin + 5, leftY);
  leftY += addressLines.length * 4.5;

  if (noteLines.length > 0) {
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(8.5);
    doc.text(noteLines, margin + 5, leftY + 1);
  }

  // Right Column inside Metadata Box
  let rightY = metaBoxTop + 7;
  doc.setTextColor(39, 150, 180);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.text("PAYMENT & DISPATCH", rightEdge - 5, rightY, { align: "right" });

  const paymentLabel =
    PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod || "N/A";
  const expectedDelivery =
    district.toLowerCase() === "dhaka"
      ? "2-3 business days"
      : "3-5 business days";

  rightY += 6;
  doc.setTextColor(9, 27, 54);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(`Method: ${paymentLabel}`, rightEdge - 5, rightY, {
    align: "right",
  });

  rightY += 5;
  doc.text(`Estimated Arrival: ${expectedDelivery}`, rightEdge - 5, rightY, {
    align: "right",
  });

  if (order.promoCode) {
    rightY += 5;
    doc.setTextColor(13, 105, 112);
    doc.setFont("helvetica", "bold");
    doc.text(`Promo Applied: ${order.promoCode}`, rightEdge - 5, rightY, {
      align: "right",
    });
  }

  // Itemized Product Table
  let y = metaBoxTop + metaBoxHeight + 10;

  const drawTableHeader = (headerY) => {
    doc.setFillColor(9, 27, 54);
    doc.roundedRect(margin, headerY, contentWidth, 9, 1.5, 1.5, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text("ITEM", margin + 4, headerY + 6);
    doc.text("VARIANT", margin + 84, headerY + 6);
    doc.text("QTY", margin + 124, headerY + 6, { align: "center" });
    doc.text("UNIT PRICE", margin + 149, headerY + 6, { align: "right" });
    doc.text("TOTAL", rightEdge - 4, headerY + 6, { align: "right" });
  };

  drawTableHeader(y);
  y += 14;

  const orderItems = Array.isArray(order.items) ? order.items : [];
  orderItems.forEach((item) => {
    const titleLines = doc.splitTextToSize(item.title || "Item", 74);
    const variantText =
      [item.size && `Size ${item.size}`, item.color]
        .filter(Boolean)
        .join(" / ") || "Standard";
    const variantLines = doc.splitTextToSize(variantText, 34);
    const rowLines = Math.max(titleLines.length, variantLines.length);
    const rowHeight = Math.max(8, rowLines * 4.5 + 4);

    if (y + rowHeight > 252) {
      doc.addPage();
      y = 20;
      drawTableHeader(y);
      y += 14;
    }

    const unitPrice = Number(item.price || 0);
    const qty = Number(item.quantity || 1);
    const lineTotal = unitPrice * qty;

    doc.setTextColor(9, 27, 54);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(titleLines, margin + 4, y);

    doc.setTextColor(71, 85, 105);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text(variantLines, margin + 84, y);

    doc.setTextColor(9, 27, 54);
    doc.text(String(qty), margin + 124, y, { align: "center" });
    doc.text(formatPdfPrice(unitPrice), margin + 149, y, { align: "right" });

    doc.setFont("helvetica", "bold");
    doc.text(formatPdfPrice(lineTotal), rightEdge - 4, y, { align: "right" });

    const dividerY = y + rowHeight - 3;
    doc.setDrawColor(233, 238, 243);
    doc.line(margin, dividerY, rightEdge, dividerY);

    y += rowHeight + 2;
  });

  // Financial Summary
  if (y + 42 > 268) {
    doc.addPage();
    y = 24;
  }

  y += 4;
  const summaryLabelX = rightEdge - 62;
  const computedSubtotal =
    order.subtotal ??
    orderItems.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
      0,
    );
  const deliveryFee = Number(order.deliveryFee || 0);
  const discount = Number(order.discount || 0);
  const grandTotal = Number(
    order.total ?? Math.max(0, computedSubtotal + deliveryFee - discount),
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text("Subtotal", summaryLabelX, y);
  doc.setTextColor(9, 27, 54);
  doc.text(formatPdfPrice(computedSubtotal), rightEdge - 4, y, {
    align: "right",
  });

  y += 6;
  doc.setTextColor(71, 85, 105);
  doc.text("Delivery Charge", summaryLabelX, y);
  doc.setTextColor(9, 27, 54);
  doc.text(
    deliveryFee > 0 ? formatPdfPrice(deliveryFee) : "Complimentary",
    rightEdge - 4,
    y,
    { align: "right" },
  );

  if (discount > 0) {
    y += 6;
    doc.setTextColor(13, 105, 112);
    doc.text(
      `Promo Discount${order.promoCode ? ` (${order.promoCode})` : ""}`,
      summaryLabelX,
      y,
    );
    doc.setFont("helvetica", "bold");
    doc.text(`-${formatPdfPrice(discount)}`, rightEdge - 4, y, {
      align: "right",
    });
  }

  y += 4;
  doc.setDrawColor(203, 213, 225);
  doc.line(summaryLabelX, y, rightEdge, y);

  y += 7;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  doc.setTextColor(9, 27, 54);
  doc.text("Grand Total", summaryLabelX, y);
  doc.text(formatPdfPrice(grandTotal), rightEdge - 4, y, { align: "right" });

  // Official Thank-You Footer Note
  const footerY = Math.max(y + 16, 272);
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, footerY - 6, rightEdge, footerY - 6);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(9, 27, 54);
  doc.text("Thank you for choosing Shonkhonil.", pageWidth / 2, footerY, {
    align: "center",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    "Every ensemble is inspected at our Banani atelier prior to dispatch. For assistance, call +880 1700-000000.",
    pageWidth / 2,
    footerY + 5,
    { align: "center" },
  );

  const safeOrderId = String(order.id || "Order").replace(/[^a-zA-Z0-9-_]/g, "");
  doc.save(`Shonkhonil-Invoice-${safeOrderId}.pdf`);
}
