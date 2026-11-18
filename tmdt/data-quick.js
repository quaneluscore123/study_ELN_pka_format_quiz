// Tab "Học nhanh": 12 thẻ nhóm — các câu trùng ý được ghép chung
// {name, qs:[số câu], key: dòng cần thuộc, common:[ý chung], each:{câu: "ý riêng"}}
window.QUICK_GROUPS = [
{name:"Khái niệm & phân loại TMĐT",qs:[1,2],key:"HẸP = ĐẶT online · RỘNG = DÙNG điện tử · Phân loại theo AI BÁN – AI MUA",
 common:["Hẹp: ít nhất khâu đặt hàng qua mạng.","Rộng: mọi hoạt động kinh doanh có dùng điện tử.","Phân loại: xét người bán – người mua, không xét chủ nền tảng."],
 each:{1:"2 lợi ích: Doanh nghiệp (bán xa, 24/7, ít chi phí, đo được) · Người mua (tìm nhanh, so giá, mua mọi lúc).",
       2:"B2C vs C2C so 4 điểm: người bán · hàng · giá · niềm tin. B2B cần thêm: BÁO – PHÂN – NỢ – LẶP (báo giá riêng, phân quyền, công nợ, đặt lặp lại)."}},
{name:"Mô hình kinh doanh",qs:[6,7],key:"BÁN – QUẢNG – ĐĂNG – PHÍ – LIÊN · Hỏi: AI SỞ HỮU HÀNG?",
 common:["Biết “cho ai cái gì” (đề xuất giá trị) rồi mới chọn cách thu tiền."],
 each:{6:"Điều kiện / dấu hiệu hỏng: Bán (đủ lãi / bán nhiều lại lỗ) · Quảng cáo (đông người / nhà QC bỏ đi) · Đăng ký (dùng đều / huỷ sớm) · Phí giao dịch (sàn có ích / giao dịch lén) · Liên kết (khán giả tin / chuyển đổi sụp).",
       7:"Nhà bán lẻ CÓ hàng, sàn KHÔNG. So 3 cột THU – CHI – RỦI RO. Điểm chung: cùng cần LTV, cùng cần niềm tin."}},
{name:"Đa kênh: sàn hay website?",qs:[8,18,20],key:"Sàn để CÓ khách · Web để GIỮ khách · 1 KHO dữ liệu chung",
 common:["Chỉ bán sàn: phụ thuộc phí, không có dữ liệu khách.","Có web riêng: giữ khách, bán lại rẻ, chủ động giá.","Bắt buộc: ĐỒNG BỘ TỒN KHO (không thì bán trùng).","Câu chốt: không chọn kênh nào, mà PHỐI HỢP các kênh."],
 each:{8:"Viết đúng 4 ý chung là đủ.",
       18:"Đồng ý. Giao vai: MXH (cho biết) – Web (mua) – Sàn (khách mới) – Cửa hàng (thử, đổi) – Email (giữ khách).",
       20:"Theo giai đoạn: THỬ trên sàn → GIỮ bằng kênh riêng → MỞ RỘNG bằng website. Ngoại lệ: B2B, hàng đắt cần web sớm."}},
{name:"Hạ tầng công nghệ",qs:[3,9,10],key:"MẠNG – WEB – MÁY – DỮ – MÂY – KIẾN",
 common:["MẠNG: Internet, TCP/IP, IP.","WEB: khách – chủ, HTTP/HTTPS.","MÁY: máy chủ, tên miền, DNS, CDN.","DỮ: CSDL (SQL cho đơn hàng, NoSQL cho hành vi).","MÂY: IaaS – PaaS – SaaS, co giãn.","KIẾN: kiến trúc, API, headless."],
 each:{3:"Kể đủ 6 phần, mỗi phần 1 câu vai trò. Kết: thiếu 1 mắt xích là web không chạy.",
       9:"4 tầng Ứng – Giao – Mạng – Liên (HTTP – TCP – IP – Wi-Fi). Chuyển mạch gói = đoàn xe máy: mỗi xe một đường, tắc đường vẫn tới.",
       10:"Đội nhỏ → KHÔNG dùng microservice. Chống sập: mây co giãn, scale up/out, CDN, cache, thử tải trước, cho khách xếp hàng."}},
{name:"Thanh toán điện tử & COD",qs:[4,19],key:"Mỗi rủi ro 1 thuốc · QR mặc định, COD có giới hạn",
 common:[],
 each:{4:"Dò thẻ → giới hạn thử, OTP · Chiếm tài khoản → MFA · Lộ thẻ → không lưu, token · Sửa kết quả → hỏi máy chủ · Trừ 2 lần → khoá trùng + đối soát · Chối nhận → bằng chứng giao · Lừa đảo → xác minh kênh khác.",
       19:"3 góc: Người mua (tin hơn) – Người bán (tốn VỐN, HOÀN hàng, ĐỐI CHIẾU) – Hệ thống (QR tăng) → nên hạn chế có kiểm soát."}},
{name:"Marketing điện tử",qs:[5,13,21],key:"KÉO – CHỐT – GIỮ – NHẮM – ĐO",
 common:["Doanh thu = Lưu lượng × Tỷ lệ chuyển đổi × Giá trị đơn.","3 kênh: Trả phí → Sở hữu → Kiếm được.","Lợi thế lớn nhất: ĐO được đơn đến từ đâu."],
 each:{5:"Viết 5 vai trò KÉO – CHỐT – GIỮ – NHẮM – ĐO, mỗi cái 1 câu.",
       13:"4 mô hình: CUỐI – ĐẦU – ĐỀU – DẦN. Tương tác cuối → cắt kênh tạo nhu cầu → mất khách dần. Kiểm chứng: TẮT THỬ kênh.",
       21:"Đẹp ≠ có khách. Lỗi ở: SEO – Marketing – Định vị – Tốc độ – Đo lường → sửa đúng 5 chữ đó."}},
{name:"TÍNH phễu chuyển đổi",qs:[11,26],key:"Tỷ lệ = SAU ÷ TRƯỚC · Đơn tăng = NGƯỜI VÀO × MỨC TĂNG × TỶ LỆ SAU",
 common:["Bước có tỷ lệ thấp nhất = yếu nhất.","Chọn chỗ sửa theo SỐ ĐƠN tăng thêm."],
 each:{11:"42% → 26% → 56% → 45%; tổng 2,8%. A ≈ 42 đơn, B = 62 đơn → chọn B.",
       26:"CTR 4%. 75% → 20% → 50% → 75%; tổng 5,625%. Yếu nhất: xem → giỏ → sửa trang sản phẩm (+5 điểm ≈ 450 đơn)."}},
{name:"TÍNH quảng cáo & A/B",qs:[12,27],key:"HIỂN THỊ → NHẤP → ĐƠN → TIỀN · Hoà vốn = 1 ÷ biên",
 common:["CPM = chi ÷ hiển thị × 1.000 · CTR = nhấp ÷ hiển thị.","CPC = chi ÷ nhấp · CVR = đơn ÷ nhấp · CPA = chi ÷ đơn.","ROAS = doanh thu ÷ chi · AOV = doanh thu ÷ số đơn."],
 each:{12:"60k · 1,5% · 4k · 2% · 200k. ROAS 3,5 < 4 → lỗ 3 triệu → cần CVR 2,29%.",
       27:"A: 15% · 6% · 300k · 144tr. B: 20% · 7% · 250k · 140tr. B thắng tỷ lệ, A thắng tiền → xem thêm lợi nhuận, hoàn/huỷ, thống kê."}},
{name:"Dữ liệu cá nhân & riêng tư",qs:[14,16],key:"Bí mật = AI ĐỌC · Riêng tư = DÙNG LÀM GÌ · Luật 91/2025",
 common:["Két chắc nhưng chủ két đem đồ đi bán.","6 nguyên tắc: HỢP – MINH – MỤC – TỐI – CHÍNH – AN."],
 each:{14:"Ví dụ: sàn mã hoá kỹ nhưng bán lịch sử mua hàng của khách.",
       16:"Thừa ngày sinh, giới tính (sai TỐI THIỂU). Ô đánh sẵn + gộp (không tự nguyện). Sửa: bỏ trường thừa, ô để trống, tách riêng."}},
{name:"Sự cố & lộ dữ liệu",qs:[15,22],key:"PHÁT HIỆN – CÔ LẬP – KHẮC PHỤC – THÔNG BÁO",
 common:["Lưu bằng chứng TRƯỚC khi khởi động lại (như hiện trường vụ án).","Khôi phục bản sao lưu có TRƯỚC lúc bị xâm nhập."],
 each:{15:"Viết 4 giai đoạn + lý do lưu bằng chứng (không thì không biết đường vào, bị vào lại).",
       22:"5 lỗ hổng: HACK – MẬT KHẨU – NỘI BỘ – SAO LƯU – CHIA SẺ. Phòng: HTTPS, chống SQL Injection, WAF, MFA, phân quyền, mã hoá."}},
{name:"Người mua bị thiệt (hàng sai, hàng giả)",qs:[23,24],key:"Mua: khiếu nại NƠI ĐÃ MUA · Sàn: XÁC THỰC – GIẢI QUYẾT – GỠ",
 common:["Quyền được thông tin đúng → đổi, trả, hoàn tiền, bồi thường (Luật 19/2023).","Sàn có nghĩa vụ theo Luật TMĐT 122/2025.","Đạo đức: CÔNG KHAI – ĐỔI VAI – BỀN VỮNG."],
 each:{23:"Chia 2 góc LUẬT – ĐẠO ĐỨC + hậu quả kinh doanh (hoàn hàng, đánh giá xấu, mất khách).",
       24:"6 bên: MUA – BÁN – SÀN – VÍ – SHIP – NHÀ NƯỚC (người bán chịu chính). Bằng chứng: TRANG – MÃ ĐƠN – BIÊN LAI – CHAT – VIDEO – IMEI."}},
{name:"Hợp đồng & chứng cứ",qs:[17,25],key:"ĐỀ NGHỊ → CHẤP NHẬN · Nhiều dữ liệu KHỚP nhau mới đủ",
 common:["Hợp đồng điện tử có giá trị như hợp đồng giấy (Luật 20/2023)."],
 each:{17:"Khách bấm = hình thành → phải bán giá sai. Shop xác nhận = hình thành → được từ chối. Chữ ký: ẢNH – TỰ KÝ – CÔNG CỘNG (hoá đơn dùng loại công cộng).",
       25:"Log trả lời: AI – Ở ĐÂU – MÁY NÀO – KHI NÀO – ĐĂNG NHẬP SAO – TRẢ TIỀN SAO. Order ID không đủ (chỉ chứng minh có đơn)."}}
];

(function(){
  const box = document.getElementById("tab-quick");
  if (!box) return;
  const G = window.QUICK_GROUPS;
  const QTEXT = {}; (window.ESSAY||[]).forEach(e => QTEXT[e[0]] = e[3]);
  const esc = s => String(s).replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
  let order = G.map((_,i)=>i), i = 0, list = false;
  box.innerHTML = `
  <div class="card">
    <div class="row" style="gap:16px">
      <label class="opt"><input type="checkbox" id="qk-showq" checked> Hiện đề câu hỏi</label>
      <button class="chip" id="qk-shuffle">Trộn thẻ</button>
      <span class="chip on" id="qk-v-card">Thẻ lật</span><span class="chip" id="qk-v-list">Xem tất cả</span>
    </div>
    <p class="muted" style="font-size:13px;margin:10px 0 0">27 câu gom thành 12 thẻ. Mặt trước: đọc dòng 🔑 và đề câu → tự nói đáp án. Bấm thẻ (hoặc <kbd>Space</kbd>) để lật xem. <kbd>←</kbd> <kbd>→</kbd> để chuyển thẻ.</p>
  </div>
  <div id="qk-cardview">
    <div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="score" id="qk-pos"></span></div>
    <div class="flip" id="qk-flip"><div class="flip-in">
      <div class="face front" id="qk-front"></div>
      <div class="face back" id="qk-back"></div>
    </div></div>
    <div class="bar" style="margin-top:0">
      <button class="btn gray" id="qk-prev">← Trước</button>
      <button class="btn" id="qk-turn">Lật thẻ</button>
      <button class="btn gray" id="qk-next">Sau →</button>
    </div>
  </div>
  <div id="qk-listview" class="hidden"></div>`;
  const $ = id => document.getElementById(id);
  const qBlock = g => $("qk-showq").checked ? `<div style="margin-top:12px">${g.qs.map(n=>`<div style="font-size:14px;margin-bottom:6px"><b>Câu ${n}.</b> ${esc(QTEXT[n]||"")}</div>`).join("")}</div>` : `<div class="muted" style="margin-top:10px;font-size:14px">Câu ${g.qs.join(", ")}</div>`;
  const backHtml = g => (g.common.length ? `<div class="sec-title">Ý chung (dùng cho cả ${g.qs.length} câu)</div><ul class="points">${g.common.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>` : "") +
    `<div class="sec-title">Mỗi câu viết thêm</div><ul class="points">${g.qs.map(n=>`<li><strong>Câu ${n}:</strong> ${esc(g.each[n])}</li>`).join("")}</ul>`;
  const head = (g,k) => `<div class="badges"><span class="badge">Thẻ ${k}/${G.length}</span><span class="badge lv">Câu ${g.qs.join(" · ")}</span></div><p class="q" style="margin-bottom:8px">${esc(g.name)}</p><div class="hook" style="margin:0"><b>🔑 Thuộc dòng này</b>${esc(g.key)}</div>`;
  function show(){
    const g = G[order[i]];
    $("qk-flip").classList.remove("on");
    $("qk-pos").textContent = `Thẻ ${i+1} / ${G.length}`;
    $("qk-front").innerHTML = head(g, i+1) + qBlock(g) + `<div class="hint">👆 Bấm để lật xem đáp án</div>`;
    $("qk-back").innerHTML = `<div class="badges"><span class="badge">${esc(g.name)}</span></div>` + backHtml(g);
    $("qk-prev").disabled = i===0; $("qk-next").disabled = i===G.length-1;
  }
  function renderList(){
    $("qk-listview").innerHTML = order.map((gi,k) => { const g = G[gi];
      return `<div class="card">${head(g,k+1)}${qBlock(g)}<div style="margin-top:12px">${backHtml(g)}</div></div>`; }).join("");
  }
  function setView(l){ list = l; $("qk-v-list").classList.toggle("on", l); $("qk-v-card").classList.toggle("on", !l);
    $("qk-listview").classList.toggle("hidden", !l); $("qk-cardview").classList.toggle("hidden", l); if (l) renderList(); }
  $("qk-flip").onclick = $("qk-turn").onclick = () => $("qk-flip").classList.toggle("on");
  $("qk-prev").onclick = () => { if (i>0){ i--; show(); } };
  $("qk-next").onclick = () => { if (i<G.length-1){ i++; show(); } };
  $("qk-showq").onchange = () => { show(); if (list) renderList(); };
  $("qk-shuffle").onclick = () => { order = order.slice().sort(()=>Math.random()-.5); i = 0; show(); if (list) renderList(); };
  $("qk-v-card").onclick = () => setView(false);
  $("qk-v-list").onclick = () => setView(true);
  document.addEventListener("keydown", e => {
    if (box.classList.contains("hidden") || list || e.target.tagName==="INPUT" || e.target.tagName==="SELECT") return;
    if (e.key===" "){ e.preventDefault(); $("qk-flip").classList.toggle("on"); }
    else if (e.key==="ArrowRight") $("qk-next").click();
    else if (e.key==="ArrowLeft") $("qk-prev").click();
  });
  show();
})();
