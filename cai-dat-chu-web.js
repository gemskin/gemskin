// =========================================================================
// CÀI ĐẶT CHỦ TRANG WEB GEMSKIN STUDIO v5.0 (HOÀN THIỆN 100%)
// =========================================================================

window.GEMSKIN_CONFIG = {
  tenThuongHieu: "GemSkin Studio",
  khauHieu: "Kho Giao Diện Gemini & Bộ 5 Thú Cưng Doraemon PC",
  tenChuWeb: "GemSkin Studio",
  thongBaoDauTrang: "🔥 SIÊU SALE OFF 99.99% → 0Đ TOÀN BỘ WEB từ 05/12 đến hết 14/12! (Giá thường: đồng giá 2k • Combo Gemini 3k • Combo 5 Chibi 2k)",

  // Liên hệ chính chủ
  linkTikTok: "https://www.tiktok.com/@gemskin09",
  tenTikTok: "@gemskin09",
  linkZalo: "https://zalo.me/0835328943",
  soZaloHienThi: "0835 328 943",
  emailHoTro: "gemskin1111@gmail.com",

  // Thông tin Quỹ MoMo / VietQR
  anhQR: "assets/qr-momo-gemskin.jpg",
  nganHangHienThi: "MoMo (VietQR / Napas 247)",
  soTaiKhoan: "PSG2633812600000016",
  tenChuTaiKhoan: "TRAN KHUU NHAT ANH",
  tenQuy: "GEMSKIN",

  // Nhạc nền trang web: The Wandering Butterfly (100% offline không lỗi link!)
  nhacNen: {
    tenBai: "The Wandering Butterfly",
    fileMp3TuyChon: "assets/the-wandering-butterfly.mp3",
    amLuongMacDinh: 0.45
  },

  // CHƯƠNG TRÌNH SALE OFF 99.99% -> 0Đ (05/12/2026 đến hết 14/12/2026)
  sale: {
    batSale: true,
    batDau: "2026-12-05T00:00:00+07:00",
    ketThuc: "2026-12-14T23:59:59+07:00",
    nhanSale: "SALE -99.99% → 0Đ (05/12 – 14/12)"
  },

  // HŨ DONATE 100K — 1 MỤC TIÊU DUY NHẤT: NÂNG CẤP LINK WEB
  donate: {
    soTienHienTai: 0,      // <-- Có người ủng hộ chỉ cần sửa số này (VD: 20000)
    mucTieu: 100000,       // Mục tiêu duy nhất: 100.000đ
    noiDungCK: "UNG HO GEMSKIN",
    tieuDe: "Hũ Donate 100k — Nâng Cấp Link Web",
    moTa: "Hũ 100k này chỉ có 1 mục tiêu duy nhất: mua tên miền riêng ngắn gọn, chuyên nghiệp thay cho đường link GitHub dài hiện tại để anh em dễ nhớ và truy cập mãi mãi!",
    cacMoc: [
      { moc: 100000, nhan: "Mục tiêu duy nhất: 100.000đ • Nâng cấp link web (Mua tên miền riêng)" }
    ],
    nhaTaiTro: [
      // { ten: "Bạn Minh Anh", soTien: 20000, loiNhan: "Chúc GemSkin sớm lên tên miền mới!" }
    ]
  },

  // COMBO GIÁ CHUẨN (Bình thường: Combo 6 Gemini = 3k, Combo 5 Chibi PC = 2k)
  comboGemini: {
    code: "COMBO6",
    name: "Combo Trọn Bộ 6 Giao Diện Gemini v5 (Có Nhạc Thật)",
    normalPrice: 3000,
    oldComparePrice: 6000,
    downloadUrl: "downloads/Combo-6-Giao-Dien-Gemini-v5.zip"
  },
  combo5Pets: {
    code: "COMBO5CHIBI",
    name: "Combo 5 Nhân Vật Doraemon Chibi PC (Không Cần Python)",
    normalPrice: 2000,
    oldComparePrice: 8000,
    downloadUrl: "downloads/Combo-5-Nhan-Vat-Doraemon-PC.zip"
  },

  // DANH SÁCH ĐẦY ĐỦ 5 NHÂN VẬT DORAEMON CHIBI PC + ĐẶT RIÊNG
  desktopPets: [
    {
      id: "nobita-pc",
      code: "NOBITAPC",
      name: "Nobita Chibi Taskbar Pet",
      badge: "MIỄN PHÍ • KHÔNG PYTHON",
      badgeType: "free",
      hot: false,
      price: 0,
      thumbClass: "thumb-nobita",
      image: "assets/nobita-happy.png",
      hoverImage: "assets/nobita-fly.png",
      desc: "Bé Nobita chạy trên mặt thanh Taskbar Windows 10/11, ngủ gật thổi bong bóng mũi, kéo quăng khóc ré, vỗ đầu làm lành và nhấp đúp bay Chong Chóng Tre!",
      features: [
        "✓ Không cần cài Python/Java — tự xuất 1 file NobitaPet.exe",
        "✓ 13 biểu cảm mượt mà + nhân bản tối đa 8 bé",
        "✓ Bật chạy chung với cả đội Doraemon cực vui"
      ],
      downloadUrl: "downloads/Nobita-Desktop-Pet-KHONG-CAN-PYTHON.zip",
      buttonText: "⬇ Tải Nobita PC (Miễn phí)"
    },
    {
      id: "doraemon-pc",
      code: "DORAEMONPC",
      name: "Doraemon Leo 2 Thành PC (PRO)",
      badge: "2.000đ • 21 SPRITE",
      badgeType: "pro",
      hot: true,
      price: 2000,
      thumbClass: "thumb-doraemon",
      image: "assets/doraemon-happy.png",
      hoverImage: "assets/doraemon-wall.png",
      desc: "Mèo máy Doraemon chuẩn Chibi 2:1:1 tự bò lên 2 bên thành trái/phải màn hình, bám tường nháy mắt ngoái nhìn, ăn Bánh Rán Dorayaki, hù chuột nhắt nhảy vọt!",
      features: [
        "✓ 21 sprite Chibi viền màu sạch + vật lý Nén & Giãn cực mượt",
        "✓ Tự leo 2 bên thành máy tính & kéo thả dính tường tức thì",
        "✓ Chuột phải: Cho ăn Bánh Rán, Hù Chuột Nhắt, Gọi leo tường"
      ],
      downloadUrl: "downloads/Doraemon-Leo-Tuong-v2-PRO.zip"
    },
    {
      id: "shizuka-pc",
      code: "SHIZUKAPC",
      name: "Shizuka Violin & Khoai Lang (PRO)",
      badge: "2.000đ • 21 SPRITE",
      badgeType: "pro",
      hot: true,
      price: 2000,
      thumbClass: "thumb-shizuka",
      image: "assets/shizuka-happy.png",
      hoverImage: "assets/shizuka-action.png",
      desc: "Bé Shizuka váy hồng tóc 2 chùm siêu cưng: tự kéo đàn Violin thả nốt nhạc, lén ăn Khoai Lang Nướng bốc khói, bò 2 bên thành màn hình & bám tường nháy mắt!",
      features: [
        "✓ 21 sprite chuẩn Chibi 2:1:1 + vật lý Nén & Giãn Squash & Stretch",
        "✓ Động tác riêng: Kéo đàn Violin + Ăn Khoai Lang Nướng",
        "✓ Bò 2 bên thành trái/phải PC + bay Chong Chóng Tre"
      ],
      downloadUrl: "downloads/Shizuka-Leo-Tuong-PRO.zip"
    },
    {
      id: "chaien-pc",
      code: "CHAIENPC",
      name: "Chaien Hát Live & Bóng Chày (PRO)",
      badge: "2.000đ • 21 SPRITE",
      badgeType: "pro",
      hot: true,
      price: 2000,
      thumbClass: "thumb-chaien",
      image: "assets/chaien-happy.png",
      hoverImage: "assets/chaien-action.png",
      desc: "Đại ca Chaien áo cam sọc vàng cực hài: cầm Micro hát Liveshow rung màn hình, vung gậy bóng chày Home Run, leo 2 bên thành máy tính cực ngầu!",
      features: [
        "✓ 21 sprite chuẩn Chibi 2:1:1 + hiệu ứng rung khi hát Liveshow",
        "✓ Động tác riêng: Cầm Micro hát Live + Vung gậy Bóng Chày",
        "✓ Bò 2 bên thành trái/phải PC + sợ Mẹ gọi về giao hàng!"
      ],
      downloadUrl: "downloads/Chaien-Leo-Tuong-PRO.zip"
    },
    {
      id: "suneo-pc",
      code: "SUNEOPC",
      name: "Suneo Máy Bay RC & Soi Gương (PRO)",
      badge: "2.000đ • 21 SPRITE",
      badgeType: "pro",
      hot: true,
      price: 2000,
      thumbClass: "thumb-suneo",
      image: "assets/suneo-happy.png",
      hoverImage: "assets/suneo-action.png",
      desc: "Thiếu gia Suneo tóc 3 chỏm siêu lém lỉnh: khoe máy bay điều khiển RC đỏ chót, cầm gương soi chải tóc bóng loáng, bò 2 bên thành màn hình không rối tóc!",
      features: [
        "✓ 21 sprite chuẩn Chibi 2:1:1 + vật lý Nén & Giãn cực mượt",
        "✓ Động tác riêng: Chơi Máy Bay RC + Soi Gương Chải Tóc 3 Chỏm",
        "✓ Bò 2 bên thành trái/phải PC + bay Chong Chóng Tre"
      ],
      downloadUrl: "downloads/Suneo-Leo-Tuong-PRO.zip"
    },
    {
      id: "custom-pc-pet",
      code: "CUSTOMPC",
      name: "Đặt Làm Thú Cưng PC Riêng",
      badge: "THIẾT KẾ RIÊNG",
      badgeType: "pro",
      hot: false,
      price: 0,
      thumbClass: "thumb-custom-pc",
      emoji: "✨🎮🐾",
      desc: "Muốn đưa nhân vật Anime, chibi bản thân, nhân vật Roblox hay linh vật riêng lên thanh Taskbar & bò 2 bên thành PC? Nhắn Zalo đặt làm riêng!",
      features: [
        "✓ Xuất thẳng 1 file .exe độc lập không cần cài Python",
        "✓ Đầy đủ vật lý bò thành máy, kéo quăng, biểu cảm & lời thoại riêng",
        "✓ Bàn giao nhanh trong 24–48h qua Zalo / Google Drive"
      ],
      customAction: true
    }
  ]
};
