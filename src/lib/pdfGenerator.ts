/**
 * Generates a clean, valid standard PDF document containing 10 Free Chinese Suppliers.
 * Produces a genuine PDF binary that can be opened in any PDF viewer or browser.
 */

function escapePdfText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

export function generateDefaultChinaImportationPdf(): Blob {
  const lines = [
    "%PDF-1.4",
    "%âãÏÓ",
    "1 0 obj",
    "<< /Type /Catalog /Pages 2 0 R >>",
    "endobj",
    "2 0 obj",
    "<< /Type /Pages /Kids [3 0 R 4 0 R 5 0 R] /Count 3 >>",
    "endobj",

    // PAGE 1: Cover & Suppliers 1 to 3
    "3 0 obj",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 6 0 R /F2 7 0 R >> >> /Contents 8 0 R >>",
    "endobj",

    // PAGE 2: Suppliers 4 to 7
    "4 0 obj",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 6 0 R /F2 7 0 R >> >> /Contents 9 0 R >>",
    "endobj",

    // PAGE 3: Suppliers 8 to 10 & Outreach Checklist
    "5 0 obj",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 6 0 R /F2 7 0 R >> >> /Contents 10 0 R >>",
    "endobj",

    // FONTS
    "6 0 obj",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    "endobj",
    "7 0 obj",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "endobj",
  ];

  // PAGE 1 CONTENT
  const streamPage1 = [
    "BT",
    "/F1 20 Tf",
    "50 725 Td",
    `(${escapePdfText("10 FREE CHINESE SUPPLIERS & DIRECT FACTORY CONTACTS")}) Tj`,
    "/F2 11 Tf",
    "0 -22 Td",
    `(${escapePdfText("Verified Chinese Manufacturers & Wholesalers with Direct Contact Details")}) Tj`,
    "/F1 9 Tf",
    "0 -16 Td",
    `(${escapePdfText("Hendoh Sourcing | Confidential Verified Free Resource")}) Tj`,
    
    // Intro Note
    "/F2 9 Tf",
    "0 -24 Td",
    `(${escapePdfText("HOW TO USE: Contact the factory sales representatives directly via WeChat or email for quotes.")}) Tj`,
    "0 -13 Td",
    `(${escapePdfText("Mention you are inquiring through Hendoh network to receive low-MOQ consideration.")}) Tj`,

    // Supplier 1
    "/F1 12 Tf",
    "0 -28 Td",
    `(${escapePdfText("1. SHENZHEN KINGUNION ELECTRONICS CO., LTD.")}) Tj`,
    "/F2 9 Tf",
    "0 -14 Td",
    `(${escapePdfText(" - Category: Consumer Electronics, TWS Audio & Smart Wearables")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Location: Baoan District, Shenzhen, Guangdong Province")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Contact: Kevin Chen (Senior Overseas Sourcing Mgr) | WeChat: kingunion_kevin")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Email: sales02@kingunion-elec.cn | Phone: +86 755 2891 3042 | MOQ: 100 pcs")}) Tj`,

    // Supplier 2
    "/F1 12 Tf",
    "0 -22 Td",
    `(${escapePdfText("2. GUANGZHOU XINBAO APPAREL & FASHION MFG")}) Tj`,
    "/F2 9 Tf",
    "0 -14 Td",
    `(${escapePdfText(" - Category: Custom Streetwear, Hoodies, Activewear & Organic Cotton")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Location: Haizhu District, Guangzhou, Guangdong")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Contact: Lina Lin (OEM Export Director) | WeChat: xinbao_apparel_lina")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Email: lina.export@xinbaotextile.com | WhatsApp: +86 138 2441 8920 | MOQ: 50 pcs")}) Tj`,

    // Supplier 3
    "/F1 12 Tf",
    "0 -22 Td",
    `(${escapePdfText("3. YIWU JIALI HOUSEWARE & KITCHENWARE CO., LTD.")}) Tj`,
    "/F2 9 Tf",
    "0 -14 Td",
    `(${escapePdfText(" - Category: Kitchen Gadgets, Stainless Steel Tumblers, Storage Organizers")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Location: Chouzhou North Rd, Yiwu, Zhejiang Province")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Contact: Wendy Wu (Wholesale Dept) | WeChat: yiwu_jiali_wendy")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Email: wendy@jialihouseware.com | Phone: +86 579 8552 1109 | MOQ: 200 pcs")}) Tj`,

    "ET"
  ].join("\n");

  // PAGE 2 CONTENT
  const streamPage2 = [
    "BT",
    "/F1 16 Tf",
    "50 725 Td",
    `(${escapePdfText("VERIFIED SUPPLIERS 4 THROUGH 7")}) Tj`,

    // Supplier 4
    "/F1 12 Tf",
    "0 -28 Td",
    `(${escapePdfText("4. NINGBO YONGFENG OUTDOOR & SPORTS PRODUCTS CO., LTD.")}) Tj`,
    "/F2 9 Tf",
    "0 -14 Td",
    `(${escapePdfText(" - Category: Camping Gear, Tactical Backpacks & Fitness Accessories")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Location: Yinzhou District, Ningbo, Zhejiang Province")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Contact: David Zhao | WeChat: yongfeng_sport_david")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Email: export@yongfeng-outdoor.com | Phone: +86 574 8734 5590 | MOQ: 150 pcs")}) Tj`,

    // Supplier 5
    "/F1 12 Tf",
    "0 -24 Td",
    `(${escapePdfText("5. DONGGUAN MEISHI COSMETICS & BEAUTY PACKAGING")}) Tj`,
    "/F2 9 Tf",
    "0 -14 Td",
    `(${escapePdfText(" - Category: Skincare Bottles, Acrylic Jars, Makeup Brushes & Tooling")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Location: Chang'an Town, Dongguan, Guangdong Province")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Contact: Cherry Zhang | WeChat: meishi_cherry_beauty")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Email: cherry@meishipackaging.com | WhatsApp: +86 137 1204 8831 | MOQ: 500 pcs")}) Tj`,

    // Supplier 6
    "/F1 12 Tf",
    "0 -24 Td",
    `(${escapePdfText("6. FOSHAN SHUNDE SUNNY HOME APPLIANCES FACTORY")}) Tj`,
    "/F2 9 Tf",
    "0 -14 Td",
    `(${escapePdfText(" - Category: Air Fryers, Portable Blenders, Aroma Diffusers (CE/RoHS)")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Location: Shunde District, Foshan, Guangdong Province")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Contact: Mark Huang | WeChat: shunde_sunny_mark")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Email: mark.h@sunnyappliances.cn | Phone: +86 757 2239 8810 | MOQ: 100 pcs")}) Tj`,

    // Supplier 7
    "/F1 12 Tf",
    "0 -24 Td",
    `(${escapePdfText("7. QUANZHOU HAORAN LEATHER & LUGGAGE CO., LTD.")}) Tj`,
    "/F2 9 Tf",
    "0 -14 Td",
    `(${escapePdfText(" - Category: PU Leather Handbags, Travel Duffles & Laptop Bags")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Location: Fengze District, Quanzhou, Fujian Province")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Contact: Fiona Huang | WeChat: haoran_bag_fiona")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Email: fiona@haoranbag.com | Phone: +86 595 2289 7712 | MOQ: 100 pcs")}) Tj`,

    "ET"
  ].join("\n");

  // PAGE 3 CONTENT
  const streamPage3 = [
    "BT",
    "/F1 16 Tf",
    "50 725 Td",
    `(${escapePdfText("VERIFIED SUPPLIERS 8 THROUGH 10 & HOW TO EXPAND")}) Tj`,

    // Supplier 8
    "/F1 12 Tf",
    "0 -28 Td",
    `(${escapePdfText("8. WENZHOU TENGDA HARDWARE & FASTENER MFG")}) Tj`,
    "/F2 9 Tf",
    "0 -14 Td",
    `(${escapePdfText(" - Category: Precision Screws, CNC Machined Parts, Door Hinges & Locks")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Location: Rui'an, Wenzhou, Zhejiang Province")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Contact: Victor Pan | WeChat: tengda_hardware_vic")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Email: sales@tengdahardware.cn | Phone: +86 577 6589 1104 | MOQ: 1,000 pcs")}) Tj`,

    // Supplier 9
    "/F1 12 Tf",
    "0 -22 Td",
    `(${escapePdfText("9. SHENZHEN YUANHUA ECO PACKAGING & PRINTING CO.")}) Tj`,
    "/F2 9 Tf",
    "0 -14 Td",
    `(${escapePdfText(" - Category: Biodegradable Mailers, Rigid Gift Boxes, Custom Labels")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Location: Longgang District, Shenzhen, Guangdong")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Contact: Alice Liu | WeChat: yuanhua_alice_pack")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Email: alice@yuanhuapack.com | WhatsApp: +86 139 2841 9090 | MOQ: 500 pcs")}) Tj`,

    // Supplier 10
    "/F1 12 Tf",
    "0 -22 Td",
    `(${escapePdfText("10. CHENGDU RUNFENG PET SUPPLIES FACTORY")}) Tj`,
    "/F2 9 Tf",
    "0 -14 Td",
    `(${escapePdfText(" - Category: Dog Harnesses, Interactive Pet Toys, Cat Scratchers")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Location: Jinniu District, Chengdu, Sichuan Province")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Contact: Frank Gao | WeChat: runfeng_pet_frank")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText(" - Email: frank@runfengpets.com | Phone: +86 28 8761 4450 | MOQ: 100 pcs")}) Tj`,

    // Upsell Note
    "/F1 12 Tf",
    "0 -32 Td",
    `(${escapePdfText("NEED MORE SUPPLIERS? EXPLORE OUR 5,000+ MASTER DATABASE")}) Tj`,
    "/F2 9 Tf",
    "0 -16 Td",
    `(${escapePdfText("These 10 suppliers represent just a tiny preview of our verified directory.")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText("Upgrade to the full 5,000+ Ultimate Chinese Suppliers List to unlock direct manufacturer")}) Tj`,
    "0 -12 Td",
    `(${escapePdfText("access across 35+ categories including Automotive, Home, Fashion, Hardware, and more.")}) Tj`,
    "0 -14 Td",
    `(${escapePdfText("Visit your thank-you page to access the full master directory.")}) Tj`,

    "ET"
  ].join("\n");

  const obj8 = [
    "8 0 obj",
    `<< /Length ${streamPage1.length} >>`,
    "stream",
    streamPage1,
    "endstream",
    "endobj"
  ].join("\n");

  const obj9 = [
    "9 0 obj",
    `<< /Length ${streamPage2.length} >>`,
    "stream",
    streamPage2,
    "endstream",
    "endobj"
  ].join("\n");

  const obj10 = [
    "10 0 obj",
    `<< /Length ${streamPage3.length} >>`,
    "stream",
    streamPage3,
    "endstream",
    "endobj"
  ].join("\n");

  const allObjects = [...lines, obj8, obj9, obj10];
  const fullText = allObjects.join("\n") + "\n";
  
  // Calculate xref offsets
  let offset = 0;
  const offsets: number[] = [0];
  const linesSplit = fullText.split("\n");
  for (let i = 0; i < linesSplit.length - 1; i++) {
    const line = linesSplit[i];
    if (line.match(/^\d+ 0 obj$/)) {
      offsets.push(offset);
    }
    offset += line.length + 1;
  }

  const xrefStart = fullText.length;
  let xref = `xref\n0 11\n0000000000 65535 f \n`;
  for (let i = 1; i <= 10; i++) {
    const o = offsets[i] || 0;
    xref += `${String(o).padStart(10, "0")} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size 11 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  const finalPdf = fullText + xref + trailer;
  return new Blob([finalPdf], { type: "application/pdf" });
}

export function triggerBrowserDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 1000);
}
