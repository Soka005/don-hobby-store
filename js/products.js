// === DỮ LIỆU DANH MỤC ===
const CATEGORIES = [
  { id: "shf",    name: "SHFiguarts",   hue: 0,   emoji: "🦸" },
  { id: "gundam", name: "Gundam",       hue: 210, emoji: "🤖" },
  { id: "anime",  name: "Anime Figure", hue: 330, emoji: "✨" },
  { id: "kit",    name: "Model Kit",    hue: 40,  emoji: "🔧" },
  { id: "acc",    name: "Accessories",  hue: 150, emoji: "⚙️" }
];

// === DỮ LIỆU SẢN PHẨM ===
// cat: shf | gundam | anime | kit | acc
// hue: 0–360, dùng để tạo màu cho ảnh minh họa
// stock: số lượng tồn kho (0 = hết hàng)
const PRODUCTS = [
  {"name": "S.H.Figuarts: Kamen Rider Saber Primitive Dragon", "code": "SHF-008", "cat": "shf", "brand": "Bandai Tamashii", "price": 2000000, "old": null, "stock": 1, "desc": "Mô hình chính hãng SHF: Kamen Rider Saber Primitive Dragon của hãng Bandai\n- Chất liệu: nhựa PVC\n- Chiều cao: 6 inch (khoảng 15,3 cm), nặng ~ 300g\n- Phụ kiện: như hình\n- Hơn 20 khớp cử động linh hoạt cho các bạn tự do thay đổi tư thế\n- Hãng sản xuất: Bandai\n- Xuất xứ: Nhật Bản", "isNew": true, "images": ["https://bizweb.dktcdn.net/thumb/1024x1024/100/503/392/products/1-38b2cf0f-aeb4-49d4-b0cd-5b846bd2ee30.jpg?v=1767975049617", "https://bizweb.dktcdn.net/thumb/1024x1024/100/503/392/products/2-a9ee6e9c-5a77-44ac-888d-e67e196f637e.jpg?v=1767975050557", "https://bizweb.dktcdn.net/thumb/1024x1024/100/503/392/products/3-61f98902-5231-4de7-91ce-b5b2c6dd8c5e.jpg?v=1767975051293"], "cost": 1700000, "flashPrice": 0, "flashStart": "", "flashEnd": "", "preorderEnabled": false, "deposit": 0, "releaseDate": "", "preorderLimit": 0, "id": 1796278916329, "hue": 0, "specs": {"Chiều cao": "15,3 cm (theo mô tả)", "Chất liệu": "PVC (theo mô tả)", "Khối lượng": "Khoảng 300 g (theo mô tả)"}, "rating": 0, "ratingCount": 0, "reviews": []},
  {"name": "S.H.Figuarts Naruto", "code": "SHF-006", "cat": "shf", "brand": "Bandai Tamashii", "price": 1400000, "old": null, "stock": 3, "desc": "Thông tin sản phẩm\nMô hình S.H.Figuarts Naruto của Bandai\n- Chất liệu: nhựa PVC\n- Chiều cao: 6 inch (khoảng 15,3 cm), nặng ~ 300g\n- Phụ kiện: như hình\n- Hơn 20 khớp cử động linh hoạt cho các bạn tự do thay đổi tư thế\n- Hãng sản xuất: Bandai\n- Xuất xứ: Nhật Bản", "isNew": true, "images": ["https://nerdzoic.com/cdn/shop/files/SHF_NARUTO_05re.jpg?crop=center&height=2000&v=1765471775&width=1429", "https://www.kappahobby.com/cdn/shop/files/SHF_NARUTO_08re_1024x1024.jpg?v=1764973316", "https://nerdzoic.com/cdn/shop/files/SHF_NARUTO_07re.jpg?crop=center&height=1429&v=1765471775&width=2000"], "cost": 600000, "flashPrice": 1349997, "flashStart": "2026-12-03T12:53", "flashEnd": "2027-03-31T23:59", "preorderEnabled": false, "deposit": 0, "releaseDate": "", "preorderLimit": 0, "id": 1796277330633, "hue": 0, "specs": {"Chiều cao": "15,3 cm (theo mô tả)", "Chất liệu": "PVC (theo mô tả)", "Khối lượng": "Khoảng 300 g (theo mô tả)"}, "rating": 0, "ratingCount": 0, "reviews": []},
  { id:1,  code:"SHF-001", name:"S.H.Figuarts Iron Man Mark 85",          cat:"shf",    brand:"Bandai Tamashii", price:2150000, old:2450000,  isNew:false, stock:5,  hue:0,
    desc:"Figure khớp cử động cao, kèm nhiều tay thay thế và hiệu ứng repulsor. Phù hợp cho người sưu tầm và trưng bày.",
    specs:{"Tỉ lệ":"1/12","Chiều cao":"16 cm","Chất liệu":"ABS/PVC","Xuất xứ":"Nhật Bản","Năm phát hành":"2024"},
    rating:4.8, ratingCount:24,
    reviews:[{name:"Minh Tuấn",rating:5,text:"Figure cực kỳ chắc chắn, khớp cử động mượt mà. Rất đáng tiền!",date:"15/10/2026"},
             {name:"Lan Anh",rating:5,text:"Đóng gói kỹ, hàng nguyên seal. Màu sắc đẹp hơn hình.",date:"02/11/2026"},
             {name:"Hoàng Long",rating:4,text:"Sản phẩm tốt nhưng giá hơi cao so với thị trường.",date:"10/11/2026"}] },

  { id:2,  code:"SHF-002", name:"S.H.Figuarts Spider-Man Far From Home",   cat:"shf",    brand:"Bandai Tamashii", price:1450000, old:null,     isNew:true,  stock:8,  hue:10,
    desc:"Bộ phụ kiện đầy đủ gồm tay phóng tơ, mắt thay thế và đế trưng bày. Khớp cử động linh hoạt với 30+ điểm khớp.",
    specs:{"Tỉ lệ":"1/12","Chiều cao":"15 cm","Chất liệu":"ABS/PVC","Xuất xứ":"Nhật Bản","Năm phát hành":"2026"},
    rating:4.9, ratingCount:31,
    reviews:[{name:"Tiến Dũng",rating:5,text:"Mua lần 2 rồi, lần nào cũng hài lòng!",date:"18/11/2026"},
             {name:"Thu Hà",rating:5,text:"Tạo dáng linh hoạt siêu ấn tượng, tặng bạn trai rất thích.",date:"20/11/2026"}] },

  { id:3,  code:"SHF-003", name:"S.H.Figuarts Son Goku Ultra Instinct",    cat:"shf",    brand:"Bandai Tamashii", price:1890000, old:2100000,  isNew:false, stock:0,  hue:220,
    desc:"Phiên bản Ultra Instinct với tóc bạc và hiệu ứng khí chi tiết. Hiệu ứng aura màu trắng bạc đặc sắc.",
    specs:{"Tỉ lệ":"1/12","Chiều cao":"14.5 cm","Chất liệu":"ABS/PVC","Xuất xứ":"Nhật Bản","Năm phát hành":"2023"},
    rating:4.7, ratingCount:18,
    reviews:[{name:"Văn Khoa",rating:5,text:"Hiệu ứng khí đẹp vô cùng. Tiếc là hết hàng mãi.",date:"05/09/2026"}] },

  { id:4,  code:"SHF-004", name:"S.H.Figuarts Kamen Rider Zero-One",       cat:"shf",    brand:"Bandai Tamashii", price:1350000, old:null,     isNew:true,  stock:6,  hue:45,
    desc:"Lớp giáp sơn chi tiết, kèm vũ khí Attache Calibur. Màu vàng-đen đặc trưng được tái hiện sắc nét.",
    specs:{"Tỉ lệ":"1/12","Chiều cao":"15 cm","Chất liệu":"ABS/PVC","Xuất xứ":"Nhật Bản","Năm phát hành":"2026"},
    rating:4.6, ratingCount:12,
    reviews:[{name:"Bảo Nam",rating:5,text:"Kamen Rider fan sẽ không thể bỏ qua!",date:"25/11/2026"}] },

  { id:5,  code:"GUN-001", name:"RG 1/144 RX-78-2 Gundam",                 cat:"gundam", brand:"Bandai",          price:980000,  old:null,     isNew:false, stock:12, hue:215,
    desc:"Real Grade với khung xương trong, lắp ráp không cần keo. Bộ decal chi tiết và khung inner frame hoạt động được.",
    specs:{"Tỉ lệ":"1/144","Chiều cao":"12 cm","Chất liệu":"PS/ABS","Cấp độ":"Real Grade","Xuất xứ":"Nhật Bản"},
    rating:4.9, ratingCount:42,
    reviews:[{name:"Minh Khải",rating:5,text:"Classic của dòng Gunpla, lắp rất thỏa mãn!",date:"01/10/2026"},
             {name:"Phong Vũ",rating:5,text:"Phù hợp cho người mới bắt đầu dòng RG.",date:"20/10/2026"}] },

  { id:6,  code:"GUN-002", name:"MG 1/100 Strike Freedom Gundam",           cat:"gundam", brand:"Bandai",          price:1850000, old:2050000,  isNew:false, stock:4,  hue:205,
    desc:"Master Grade có cánh Wings of Light, khung xương chi tiết. Cánh vàng kim phát sáng dưới UV rất ấn tượng.",
    specs:{"Tỉ lệ":"1/100","Chiều cao":"18 cm","Chất liệu":"PS/ABS/PE","Cấp độ":"Master Grade","Xuất xứ":"Nhật Bản"},
    rating:4.9, ratingCount:56,
    reviews:[{name:"Duy Khang",rating:5,text:"Huyền thoại MG, lắp mất cả tuần nhưng cực kỳ đáng!",date:"15/09/2026"}] },

  { id:7,  code:"GUN-003", name:"HG 1/144 Gundam Aerial",                   cat:"gundam", brand:"Bandai",          price:420000,  old:null,     isNew:true,  stock:20, hue:190,
    desc:"High Grade dễ lắp, phù hợp người mới chơi Gunpla. Màu xanh lam pastel thanh lịch theo phong cách Witch from Mercury.",
    specs:{"Tỉ lệ":"1/144","Chiều cao":"11 cm","Chất liệu":"PS/ABS","Cấp độ":"High Grade","Xuất xứ":"Nhật Bản"},
    rating:4.7, ratingCount:88,
    reviews:[{name:"Thảo Linh",rating:5,text:"Entry level tuyệt vời, màu xanh rất cute!",date:"05/11/2026"},
             {name:"Ngọc Hân",rating:4,text:"Dễ lắp, giá hợp lý, phù hợp cho bé.",date:"12/11/2026"}] },

  { id:8,  code:"GUN-004", name:"PG Unicorn Gundam 1/60",                   cat:"gundam", brand:"Bandai",          price:5900000, old:6500000,  isNew:false, stock:2,  hue:0,
    desc:"Perfect Grade có LED, biến hình Destroy Mode, dành cho người sưu tầm. Bộ LED lắp sẵn giúp mắt và phần nội khung phát sáng.",
    specs:{"Tỉ lệ":"1/60","Chiều cao":"35 cm","Chất liệu":"PS/ABS/PC","Cấp độ":"Perfect Grade","Xuất xứ":"Nhật Bản"},
    rating:5.0, ratingCount:15,
    reviews:[{name:"Tuấn Anh",rating:5,text:"Siêu phẩm, LED đẹp không tưởng, trưng tủ kính nhìn rất pro!",date:"20/08/2026"}] },

  { id:9,  code:"ANI-001", name:"Nendoroid Hatsune Miku",                   cat:"anime",  brand:"Good Smile",      price:1250000, old:null,     isNew:true,  stock:7,  hue:175,
    desc:"Nendoroid chibi kèm nhiều biểu cảm và phụ kiện. Mặt cười, mặt ngại ngùng và mặt hát đều có sẵn trong hộp.",
    specs:{"Chiều cao":"10 cm","Chất liệu":"ABS/PVC","Dòng sản phẩm":"Nendoroid","Xuất xứ":"Nhật Bản","Năm phát hành":"2026"},
    rating:4.8, ratingCount:63,
    reviews:[{name:"Phương Anh",rating:5,text:"Siêu cute, mua tặng em gái mà em không chịu cho cầm 😂",date:"01/11/2026"}] },

  { id:10, code:"ANI-002", name:"Scale Figure Rem 1/7",                     cat:"anime",  brand:"Kadokawa",        price:3200000, old:3600000,  isNew:false, stock:3,  hue:215,
    desc:"Figure tỉ lệ 1/7, sơn tay tỉ mỉ, đế trong suốt. Rem trong bộ váy xanh chính hãng với chi tiết bóng-mờ siêu đẹp.",
    specs:{"Tỉ lệ":"1/7","Chiều cao":"23 cm","Chất liệu":"PVC/ABS","Xuất xứ":"Nhật Bản","Năm phát hành":"2024"},
    rating:4.9, ratingCount:29,
    reviews:[{name:"Minh Châu",rating:5,text:"Rem là waifu, figure này xứng đáng 10/10!",date:"30/10/2026"}] },

  { id:11, code:"ANI-003", name:"Figure Monkey D. Luffy Gear 5",            cat:"anime",  brand:"Banpresto",       price:650000,  old:null,     isNew:true,  stock:15, hue:350,
    desc:"Dáng chiến đấu năng động, màu sắc nổi bật. Luffy Gear 5 với bộ tóc trắng và trang phục trắng đặc trưng.",
    specs:{"Chiều cao":"18 cm","Chất liệu":"PVC","Dòng sản phẩm":"DXF","Xuất xứ":"Nhật Bản","Năm phát hành":"2026"},
    rating:4.6, ratingCount:47,
    reviews:[{name:"Hùng Cường",rating:5,text:"Gear 5 đẹp lắm, giá lại bình dân!",date:"22/11/2026"}] },

  { id:12, code:"ACC-001", name:"Bộ đế trưng bày Action Base 5 (3 cái)",   cat:"acc",    brand:"Bandai",          price:290000,  old:340000,   isNew:false, stock:30, hue:150,
    desc:"Đế đỡ trong suốt, chịu lực tốt cho figure và Gunpla. Điều chỉnh độ cao và góc nghiêng linh hoạt.",
    specs:{"Màu sắc":"Trong suốt","Chịu tải":"~500g/cái","Chất liệu":"PS","Xuất xứ":"Nhật Bản","Phù hợp":"HG/RG/Figure"},
    rating:4.5, ratingCount:72,
    reviews:[{name:"Quang Huy",rating:4,text:"Đế tốt, chắc chắn, giá rẻ. Mua nhiều để trưng bày.",date:"10/10/2026"}] },

  { id:13, code:"KIT-001", name:"Bộ dụng cụ lắp ráp Gunpla cơ bản",       cat:"kit",    brand:"GodHand",         price:380000,  old:null,     isNew:false, stock:10, hue:40,
    desc:"Kìm cắt, dao nhám và giấy mài để xử lý vết cắt chuyên nghiệp. Bộ starter kit hoàn hảo cho người mới bắt đầu.",
    specs:{"Bao gồm":"Kìm cắt, giũa, giấy mài","Chất liệu cán":"ABS","Thương hiệu":"GodHand","Xuất xứ":"Nhật Bản","Mức độ":"Mọi cấp độ"},
    rating:4.7, ratingCount:35,
    reviews:[{name:"Thành Nam",rating:5,text:"Kìm GodHand cắt rất sắc, không để lại gating mark!",date:"28/09/2026"}] },

  { id:14, code:"SHF-005", name:"S.H.Figuarts Thor Love and Thunder",       cat:"shf",    brand:"Bandai Tamashii", price:1750000, old:null,     isNew:true,  stock:4,  hue:25,
    desc:"Thor Stormbreaker với áo giáp mới, kèm Stormbreaker và Mjolnir phiên bản Love and Thunder. Chi tiết sơn nổi bật.",
    specs:{"Tỉ lệ":"1/12","Chiều cao":"16.5 cm","Chất liệu":"ABS/PVC","Xuất xứ":"Nhật Bản","Năm phát hành":"2026"},
    rating:4.6, ratingCount:8,
    reviews:[] },

  { id:15, code:"GUN-005", name:"MG 1/100 Wing Gundam Zero EW",             cat:"gundam", brand:"Bandai",          price:1650000, old:null,     isNew:false, stock:7,  hue:200,
    desc:"Wing Zero với đôi cánh thiên thần đặc trưng. Khung xương chi tiết dòng Master Grade. Fan Gundam Wing ai cũng muốn có.",
    specs:{"Tỉ lệ":"1/100","Chiều cao":"19 cm","Chất liệu":"PS/ABS","Cấp độ":"Master Grade","Xuất xứ":"Nhật Bản"},
    rating:4.9, ratingCount:33,
    reviews:[{name:"An Khang",rating:5,text:"Wing Zero đẹp nhất dòng MG, không cần bàn!",date:"08/11/2026"}] },

  { id:16, code:"ANI-004", name:"Pop Up Parade Nezuko Kamado",               cat:"anime",  brand:"Good Smile",      price:890000,  old:null,     isNew:true,  stock:9,  hue:340,
    desc:"Pop Up Parade series với chất lượng tốt giá hợp lý. Nezuko trong hộp tre cực kỳ đáng yêu.",
    specs:{"Chiều cao":"17 cm","Chất liệu":"PVC/ABS","Dòng sản phẩm":"Pop Up Parade","Xuất xứ":"Nhật Bản","Năm phát hành":"2026"},
    rating:4.7, ratingCount:54,
    reviews:[{name:"Yến Nhi",rating:5,text:"Nezuko dễ thương quá trời, giá lại rẻ hơn scale figure nhiều!",date:"15/11/2026"}] },

  { id:17, code:"ACC-002", name:"Sơn lót Gundam Mr. Surfacer 1000",         cat:"acc",    brand:"Mr. Hobby",       price:180000,  old:null,     isNew:false, stock:25, hue:160,
    desc:"Sơn lót chuẩn Nhật, bề mặt mịn, bám sơn tốt. Dùng cho Gunpla và figure trước khi sơn màu.",
    specs:{"Thể tích":"170 ml","Loại sơn":"Lacquer primer","Màu sắc":"Xám nhạt","Xuất xứ":"Nhật Bản","Dùng cho":"Gunpla / Figure"},
    rating:4.8, ratingCount:41,
    reviews:[{name:"Minh Trí",rating:5,text:"Sơn lót tốt nhất thị trường, bám tốt và khô nhanh.",date:"05/10/2026"}] },

  { id:18, code:"KIT-002", name:"Kìm cắt GodHand SPN-120",                  cat:"kit",    brand:"GodHand",         price:1200000, old:1350000,  isNew:false, stock:6,  hue:50,
    desc:"Kìm cắt một lưỡi GodHand chuyên nghiệp, không để lại vết trắng trên nhựa. Tiêu chuẩn của hobbyist Nhật.",
    specs:{"Loại":"Kìm cắt một lưỡi","Chất liệu lưỡi":"Thép SK","Chiều dài":"14 cm","Xuất xứ":"Nhật Bản","Bảo hành":"1 năm"},
    rating:4.9, ratingCount:28,
    reviews:[{name:"Duy Phong",rating:5,text:"Đầu tư một lần dùng mãi, cắt sạch không tưởng!",date:"03/11/2026"}] }
];
