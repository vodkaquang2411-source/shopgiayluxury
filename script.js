const products_hardcoded = [
    // --- GIÀY NAM ---
    { id: 1, name: 'Nike Air Force 1 \'07', price: 2799000, sale_price: 2239200, 
      image: 'img/cacmaugiay/nike-air-force-1(1).jpg',
      gallery: ['img/cacmaugiay/nike-air-force-1(1).jpg', 'img/cacmaugiay/nike-air-force-1(2).jpg', 'img/cacmaugiay/nike-air-force-1(3).jpg'],
      description: 'Kiểu dáng bóng rổ kinh điển, thoải mái và phong cách.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'nike', isNew: true, isBestSeller: true, isSale: true,
      sold: 2400, stock: 50, features: ['Công nghệ Nike Air êm ái', 'Da thật cao cấp', 'Thiết kế thoáng khí', 'Đế cao su bền bỉ'] },
    { id: 2, name: 'Adidas Ultraboost Light', price: 5200000, sale_price: 2600000, 
      image: 'img/cacmaugiay/adidas-ultraboost(1).jpg',
      gallery: ['img/cacmaugiay/adidas-ultraboost(1).jpg', 'img/cacmaugiay/adidas-ultraboost(2).jpg', 'img/cacmaugiay/adidas-ultraboost(3).jpg'],
      description: 'Nhẹ hơn, êm hơn, cho trải nghiệm chạy bộ tuyệt vời.', gender: 'nam', type: 'sneaker', purpose: 'chay-bo', brand: 'adidas', isNew: true, isBestSeller: false, isSale: false,
      sold: 850, stock: 30, features: ['Đế Light BOOST phản hồi năng lượng', 'Thân giày PRIMEKNIT+ ôm chân', 'Đế ngoài Continental™ bám đường', 'Trọng lượng siêu nhẹ'] },
    { id: 3, name: 'Giày Tây Oxford Classic', price: 1500000, sale_price: 1200000, 
      image: 'img/cacmaugiay/oxford-classic(1).jpg',
      gallery: ['img/cacmaugiay/oxford-classic(1).jpg', 'img/cacmaugiay/oxford-classic(2).jpg', 'img/cacmaugiay/oxford-classic(3).jpg'],
      description: 'Lịch lãm và sang trọng cho môi trường công sở.', gender: 'nam', type: 'tay', purpose: 'di-lam', brand: 'other', isNew: false, isBestSeller: false, isSale: false,
      sold: 320, stock: 15, features: ['Da bò thật 100%', 'Đế phíp sang trọng', 'Gia công thủ công tỉ mỉ', 'Lót giày êm ái'] },
    { id: 4, name: 'Puma Suede Classic', price: 1899000, sale_price: 1329300, 
      image: 'img/cacmaugiay/puma-suede(1).jpg',
      gallery: ['img/cacmaugiay/puma-suede(1).jpg', 'img/cacmaugiay/puma-suede(2).jpg', 'img/cacmaugiay/puma-suede(3).jpg'],
      description: 'Thiết kế cổ điển không bao giờ lỗi mốt.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'puma', isNew: false, isBestSeller: true, isSale: false,
      sold: 1200, stock: 40, features: ['Chất liệu da lộn mềm mại', 'Phong cách Retro kinh điển', 'Đế cao su đúc chắc chắn', 'Dễ dàng phối đồ'] },
    { id: 5, name: 'Chelsea Boot Da Lộn', price: 2100000, sale_price: 1050000, 
      image: 'img/cacmaugiay/chelsea-boot(1).jpg',
      gallery: ['img/cacmaugiay/chelsea-boot(1).jpg', 'img/cacmaugiay/chelsea-boot(2).jpg', 'img/cacmaugiay/chelsea-boot(3).jpg'],
      description: 'Phong cách bụi bặm, nam tính.', gender: 'nam', type: 'boot', purpose: 'di-choi', brand: 'other', isNew: true, isBestSeller: false, isSale: false,
      sold: 560, stock: 25, features: ['Thun hông co giãn tiện lợi', 'Da lộn cao cấp', 'Đế Crepe êm chân', 'Cổ cao bảo vệ mắt cá'] },
    { id: 13, name: 'Jordan 1 High Chicago', price: 8500000, sale_price: 5950000, 
      image: 'img/cacmaugiay/jordan-1-high(1).jpg',
      gallery: ['img/cacmaugiay/jordan-1-high(1).jpg', 'img/cacmaugiay/jordan-1-high(2).jpg', 'img/cacmaugiay/jordan-1-high(3).jpg'],
      description: 'Huyền thoại của các huyền thoại.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'nike', isNew: false, isBestSeller: true, isSale: false,
      sold: 5000, stock: 10, features: ['Phối màu Chicago huyền thoại', 'Chất liệu da cao cấp', 'Đệm Air ở gót chân', 'Giá trị sưu tầm cao'] },
    { id: 14, name: 'Giày Lười Loafer', price: 1200000, sale_price: 480000, 
      image: 'img/cacmaugiay/giay-luoi-loafer(1).jpg',
      gallery: ['img/cacmaugiay/giay-luoi-loafer(1).jpg', 'img/cacmaugiay/giay-luoi-loafer(2).jpg',],
      description: 'Tiện lợi, lịch sự, dễ phối đồ.', gender: 'nam', type: 'luoi', purpose: 'di-lam', brand: 'other', isNew: false, isBestSeller: false, isSale: true,
      sold: 450, stock: 35, features: ['Thiết kế không dây tiện lợi', 'Phom dáng ôm chân', 'Da mềm không gây đau chân', 'Đế chống trượt'] },
    { id: 18, name: 'New Balance 550', price: 3100000, sale_price: 2480000, 
      image: 'img/cacmaugiay/new-balance-550(1).jpg',
      gallery: ['img/cacmaugiay/new-balance-550(1).jpg', 'img/cacmaugiay/new-balance-550(2).jpg', 'img/cacmaugiay/new-balance-550(3).jpg'],
      description: 'Sự trở lại ngoạn mục của một thiết kế bóng rổ cổ điển.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'other', isNew: true, isBestSeller: true, isSale: false,
      sold: 800, stock: 20, features: ['Phong cách bóng rổ thập niên 80', 'Chất liệu da kết hợp lưới', 'Đế cao su bền bỉ', 'Cổ giày êm ái'] },
    { id: 19, name: 'Adidas Samba OG', price: 2800000, sale_price: 1960000, 
      image: 'img/cacmaugiay/adidas-samba(1).jpg',
      gallery: ['img/cacmaugiay/adidas-samba(1).jpg', 'img/cacmaugiay/adidas-samba(2).jpg', 'img/cacmaugiay/adidas-samba(3).jpg'],
      description: 'Từ sân cỏ đến đường phố, một biểu tượng không thể thay thế.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'adidas', isNew: false, isBestSeller: true, isSale: false,
      sold: 2100, stock: 15, features: ['Mũi giày chữ T bằng da lộn', 'Đế cao su màu nâu cổ điển', 'Biểu tượng 3 sọc răng cưa', 'Phong cách Classic'] },
    { id: 20, name: 'Salomon XT-6', price: 4500000, sale_price: 2700000, 
      image: 'img/cacmaugiay/salomon-xt6(1).jpg',
      gallery: ['img/cacmaugiay/salomon-xt6(1).jpg', 'img/cacmaugiay/salomon-xt6(2).jpg', 'img/cacmaugiay/salomon-xt6(3).jpg'],
      description: 'Hiệu năng vượt trội cho địa hình trail, phong cách cho thành thị.', gender: 'nam', type: 'sneaker', purpose: 'chay-bo', brand: 'other', isNew: true, isBestSeller: false, isSale: false,
      sold: 400, stock: 10, features: ['Hệ thống dây Quicklace tiện lợi', 'Đế Contagrip bám mọi địa hình', 'Công nghệ ổn định khi chạy', 'Thiết kế hầm hố'] },
    { id: 24, name: 'Balenciaga Triple S', price: 25000000, sale_price: 15000000, 
      image: 'img/cacmaugiay/balenciaga-triple-s(1).jpg',
      gallery: ['img/cacmaugiay/balenciaga-triple-s(1).jpg', 'img/cacmaugiay/balenciaga-triple-s(2).jpg',],
      description: 'Đôi chunky sneaker khởi đầu cho xu hướng đế "khủng".', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'other', isNew: false, isBestSeller: false, isSale: false,
      sold: 150, stock: 5, features: ['Thiết kế đế 3 lớp độc đáo', 'Phong cách Oversized', 'Hiệu ứng sờn cũ Washed', 'Logo thêu bên hông'] },
    { id: 25, name: 'Common Projects Achilles Low', price: 9500000, sale_price: 7600000, 
      image: 'img/cacmaugiay/common-projects(1).jpg',
      gallery: ['img/cacmaugiay/common-projects(1).jpg', 'img/cacmaugiay/common-projects(2).jpg',],
      description: 'Tối giản, tinh tế và được chế tác tại Ý.', gender: 'nam', type: 'sneaker', purpose: 'di-lam', brand: 'other', isNew: false, isBestSeller: false, isSale: false,
      sold: 200, stock: 10, features: ['Da Nappa Ý thượng hạng', 'Mã số seri mạ vàng', 'Thiết kế tối giản sang trọng', 'Đế cao su Margom bền bỉ'] },
    { id: 28, name: 'Nike Air Jordan 4 Retro', price: 6500000, sale_price: 5200000, 
      image: 'img/cacmaugiay/jordan-4(1).jpg',
      gallery: ['img/cacmaugiay/jordan-4(1).jpg', 'img/cacmaugiay/jordan-4(2).jpg',],
      description: 'Thiết kế lưới đặc trưng và các chi tiết nhựa độc đáo.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'nike', isNew: true, isBestSeller: true, isSale: false,
      sold: 1500, stock: 20, features: ['Đệm Air-Sole ở gót và mũi chân', 'Lưới thoáng khí bên hông', 'Hệ thống dây giày hỗ trợ', 'Phong cách Retro 1989'] },
    { id: 29, name: 'Adidas Yeezy Boost 350', price: 7500000, sale_price: 3750000, 
      image: 'img/cacmaugiay/yeezy-350(1).jpg',
      gallery: ['img/cacmaugiay/yeezy-350(1).jpg', 'img/cacmaugiay/yeezy-350(2).jpg', 'img/cacmaugiay/yeezy-350(3).jpg'],
      description: 'Thiết kế Primeknit độc đáo và đế Boost êm ái.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'adidas', isNew: false, isBestSeller: true, isSale: true,
      sold: 3000, stock: 10, features: ['Thân giày Primeknit ôm chân', 'Đế Boost phản hồi năng lượng', 'Thiết kế slip-on dễ mang', 'Dải sọc bên hông đặc trưng'] },
    { id: 30, name: 'Puma RS-X', price: 2900000, sale_price: 2030000, 
      image: 'img/cacmaugiay/puma-rsx(1).jpg',
      gallery: ['img/cacmaugiay/puma-rsx(1).jpg', 'img/cacmaugiay/puma-rsx(2).jpg', 'img/cacmaugiay/puma-rsx(3).jpg'],
      description: 'Phong cách retro-future với các khối màu táo bạo.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'puma', isNew: true, isBestSeller: false, isSale: false,
      sold: 450, stock: 30, features: ['Công nghệ đệm Running System', 'Thiết kế bulky hầm hố', 'Phối màu đa dạng', 'Đế cao su bám đường'] },
    { id: 32, name: 'Asics Gel-Kayano 14', price: 3800000, sale_price: 3040000, 
      image: 'img/cacmaugiay/asics-gel-kayano(1).jpg',
      gallery: ['img/cacmaugiay/asics-gel-kayano(1).jpg', 'img/cacmaugiay/asics-gel-kayano(2).jpg',],
      description: 'Cảm hứng chạy bộ những năm 2000 với công nghệ hiện đại.', gender: 'nam', type: 'sneaker', purpose: 'chay-bo', brand: 'other', isNew: true, isBestSeller: false, isSale: false,
      sold: 250, stock: 25, features: ['Công nghệ GEL giảm chấn', 'Hệ thống hỗ trợ Trusstic', 'Thiết kế lưới nhiều lớp', 'Phong cách Y2K'] },
    { id: 36, name: 'Ananas Basas High Top', price: 650000, sale_price: 585000, 
      image: 'img/cacmaugiay/ananas-basas(1).jpg',
      gallery: ['img/cacmaugiay/ananas-basas(1).jpg', 'img/cacmaugiay/ananas-basas(2).jpg', 'img/cacmaugiay/ananas-basas(3).jpg'],
      description: 'Thương hiệu Việt, dáng vulcanized cổ điển, bền bỉ và hợp túi tiền.', gender: 'nam', type: 'sneaker', purpose: 'di-hoc', brand: 'other', isNew: true, isBestSeller: true, isSale: true,
      sold: 5000, stock: 100, features: ['Vải Canvas 100% Cotton', 'Đế cao su lưu hóa', 'Thiết kế tối giản', 'Tự hào thương hiệu Việt'] },
    { id: 37, name: 'Jordan 1 Low Panda', price: 4500000, sale_price: 3150000, 
      image: 'img/cacmaugiay/jordan-1-panda(1).jpg',
      gallery: ['img/cacmaugiay/jordan-1-panda(1).jpg', 'img/cacmaugiay/jordan-1-panda(2).jpg', 'img/cacmaugiay/jordan-1-panda(3).jpg'],
      description: 'Phối màu đen trắng quốc dân, dễ phối đồ, hot trend tại Việt Nam.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'nike', isNew: false, isBestSeller: true, isSale: true,
      sold: 2800, stock: 15, features: ['Phối màu Black & White', 'Đệm Air êm ái', 'Da cao cấp bền bỉ', 'Dễ dàng mix match'] },
    { id: 40, name: 'Nike Dunk Low Grey Fog', price: 4200000, sale_price: 3360000, 
      image: 'img/cacmaugiay/nike-dunk-grey(1).jpg',
      gallery: ['img/cacmaugiay/nike-dunk-grey(1).jpg', 'img/cacmaugiay/nike-dunk-grey(2).jpg',],
      description: 'Phối màu xám khói trung tính, dễ phối đồ nhất trong dòng Dunk.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'nike', isNew: true, isBestSeller: true, isSale: false,
      sold: 1800, stock: 10, features: ['Màu Grey Fog nhã nhặn', 'Da mịn cao cấp', 'Đế bằng bám đường', 'Form giày cứng cáp'] },
    { id: 41, name: 'Vans Knu Skool Black White', price: 2100000, sale_price: 1680000, 
      image: 'img/cacmaugiay/vans-knu-skool(1).jpg',
      gallery: ['img/cacmaugiay/vans-knu-skool(1).jpg', 'img/cacmaugiay/vans-knu-skool(2).jpg',],
      description: 'Phiên bản "bánh mì" dây to của Old Skool, trend mới nhất năm nay.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'vans', isNew: true, isBestSeller: true, isSale: true,
      sold: 1200, stock: 45, features: ['Lưỡi gà và cổ giày đệm dày', 'Dây giày 3D to bản', 'Logo Sidestripe nổi 3D', 'Phong cách Puffy 90s'] },
    { id: 42, name: 'Adidas Forum Low White Blue', price: 2500000, sale_price: 1500000, 
      image: 'img/cacmaugiay/adidas-forum(1).jpg',
      gallery: ['img/cacmaugiay/adidas-forum(1).jpg', 'img/cacmaugiay/adidas-forum(2).jpg',],
      description: 'Phong cách bóng rổ cổ điển thập niên 80 với quai dán đặc trưng.', gender: 'nam', type: 'sneaker', purpose: 'di-choi', brand: 'adidas', isNew: false, isBestSeller: false, isSale: true,
      sold: 950, stock: 25, features: ['Quai dán Velcro cổ điển', 'Đế Cupsole bền bỉ', 'Da thật kết hợp da lộn', 'Phối màu Vintage'] },

    // --- GIÀY NỮ ---
    { id: 6, name: 'Converse Chuck 70', price: 1900000, sale_price: 1520000, 
      image: 'img/cacmaugiay/converse-chuck-70(1).jpg',
      gallery: ['img/cacmaugiay/converse-chuck-70(1).jpg', 'img/cacmaugiay/converse-chuck-70(2).jpg', 'img/cacmaugiay/converse-chuck-70(3).jpg'],
      description: 'Biểu tượng thời trang với chất liệu canvas cao cấp.', gender: 'nu', type: 'sneaker', purpose: 'di-hoc', brand: 'converse', isNew: false, isBestSeller: true, isSale: false,
      sold: 3200, stock: 100, features: ['Vải Canvas 12oz dày dặn', 'Đế màu ngà Vintage', 'Đệm lót OrthoLite êm ái', 'Logo gót đen đặc trưng'] },
    { id: 7, name: 'Vans Old Skool', price: 1650000, sale_price: 990000, 
      image: 'img/cacmaugiay/vans-old-skool(1).jpg',
      gallery: ['img/cacmaugiay/vans-old-skool(1).jpg', 'img/cacmaugiay/vans-old-skool(2).jpg', 'img/cacmaugiay/vans-old-skool(3).jpg'],
      description: 'Đôi giày trượt ván kinh điển với sọc jazz đặc trưng.', gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'vans', isNew: false, isBestSeller: true, isSale: false,
      sold: 4100, stock: 80, features: ['Sọc Jazz bên hông biểu tượng', 'Đế Waffle bám đường cực tốt', 'Kết hợp vải Suede và Canvas', 'Cổ giày đệm mút êm ái'] },
    { id: 8, name: 'Giày Slip-on Nữ', price: 450000, sale_price: 180000, 
      image: 'img/cacmaugiay/slip-on-nu(1).jpg',
      gallery: ['img/cacmaugiay/slip-on-nu(1).jpg', 'img/cacmaugiay/slip-on-nu(2).jpg', 'img/cacmaugiay/slip-on-nu(3).jpg'],
      description: 'Nhẹ nhàng và nữ tính, phù hợp đi làm và đi chơi.', gender: 'nu', type: 'luoi', purpose: 'di-lam', brand: 'other', isNew: true, isBestSeller: false, isSale: true,
      sold: 200, stock: 50, features: ['Thiết kế không dây dễ mang', 'Họa tiết nữ tính', 'Đế nhựa dẻo êm chân', 'Dễ dàng vệ sinh'] },
    { id: 9, name: 'Biti\'s Hunter X', price: 989000, sale_price: 791200, 
      image: 'img/cacmaugiay/bitis-hunter-x(1).jpg',
      gallery: ['img/cacmaugiay/bitis-hunter-x(1).jpg', 'img/cacmaugiay/bitis-hunter-x(2).jpg',],
      description: 'Năng động, trẻ trung, tự hào thương hiệu Việt.', gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'bitis', isNew: true, isBestSeller: false, isSale: false,
      sold: 1500, stock: 60, features: ['Đế LiteFlex siêu nhẹ', 'Vải dệt kháng khuẩn', 'Độ đàn hồi cao >40%', 'Tự hào thương hiệu Việt'] },
    { id: 10, name: 'Boot Cổ Cao Da Đen', price: 1500000, sale_price: 750000, 
      image: 'img/cacmaugiay/boot-co-cao(1).jpg',
      gallery: ['img/cacmaugiay/boot-co-cao(1).jpg', 'img/cacmaugiay/boot-co-cao(2).jpg',],
      description: 'Phong cách và cá tính cho mùa thu đông.', gender: 'nu', type: 'boot', purpose: 'di-choi', brand: 'other', isNew: false, isBestSeller: true, isSale: false,
      sold: 300, stock: 20, features: ['Khóa kéo hông tiện lợi', 'Gót vuông tôn dáng', 'Da PU mềm cao cấp', 'Giữ ấm tốt'] },
    { id: 15, name: 'Nike Air Max 97', price: 3200000, sale_price: 2560000, 
      image: 'img/cacmaugiay/nike-air-max-97(1).jpg',
      gallery: ['img/cacmaugiay/nike-air-max-97(1).jpg', 'img/cacmaugiay/nike-air-max-97(2).jpg', 'img/cacmaugiay/nike-air-max-97(3).jpg'],
      description: 'Thiết kế gợn sóng độc đáo.', gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'nike', isNew: true, isBestSeller: false, isSale: false,
      sold: 900, stock: 25, features: ['Đệm khí Full-length Air', 'Thiết kế gợn sóng lấy cảm hứng tàu cao tốc', 'Chi tiết phản quang 3M', 'Dây giày ẩn tinh tế'] },
    { id: 16, name: 'Dr. Martens 1460', price: 4200000, sale_price: 3150000, 
      image: 'img/cacmaugiay/dr-martens-1460(1).jpg',
      gallery: ['img/cacmaugiay/dr-martens-1460(1).jpg',],
      description: 'Bền bỉ, cá tính, biểu tượng văn hóa.', gender: 'nu', type: 'boot', purpose: 'di-choi', brand: 'other', isNew: false, isBestSeller: false, isSale: false,
      sold: 700, stock: 15, features: ['Da Smooth trứ danh', 'Đế đệm khí AirWair kháng dầu mỡ', 'Đường chỉ vàng đặc trưng', 'Cấu trúc Goodyear Welt siêu bền'] },
    { id: 21, name: 'Hoka Clifton 9', price: 3590000, sale_price: 1795000, 
      image: 'img/cacmaugiay/hoka-clifton-9(1).jpg',
      gallery: ['img/cacmaugiay/hoka-clifton-9(1).jpg', 'img/cacmaugiay/hoka-clifton-9(2).jpg',],
      description: 'Đệm êm ái tối đa cho những dặm đường dài.', gender: 'nu', type: 'sneaker', purpose: 'chay-bo', brand: 'other', isNew: true, isBestSeller: false, isSale: false,
      sold: 600, stock: 30, features: ['Đế giữa CMEVA siêu nhẹ', 'Công nghệ Meta-Rocker', 'Lưỡi gà êm ái', 'Đế ngoài Durabrasion Rubber'] },
    { id: 22, name: 'On Cloud 5', price: 3890000, sale_price: 2723000, 
      image: 'img/cacmaugiay/on-cloud-5(1).jpg',
      gallery: ['img/cacmaugiay/on-cloud-5(1).jpg', 'img/cacmaugiay/on-cloud-5(2).jpg', 'img/cacmaugiay/on-cloud-5(3).jpg'],
      description: 'Công nghệ CloudTec® cho cảm giác "chạy trên mây".', gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'other', isNew: false, isBestSeller: false, isSale: false,
      sold: 550, stock: 25, features: ['Công nghệ đệm CloudTec', 'Dây giày chun tiện lợi', 'Vải lưới kháng khuẩn', 'Trọng lượng siêu nhẹ'] },
    { id: 23, name: 'Gucci Ace Sneaker', price: 18500000, sale_price: 11100000, 
      image: 'img/cacmaugiay/gucci-ace(1).jpg',
      gallery: ['img/cacmaugiay/gucci-ace(1).jpg', 'img/cacmaugiay/gucci-ace(2).jpg', 'img/cacmaugiay/gucci-ace(3).jpg'],
      description: 'Thiết kế sang trọng với các chi tiết biểu tượng của Gucci.', gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'other', isNew: false, isBestSeller: false, isSale: true,
      sold: 100, stock: 5, features: ['Da cao cấp Made in Italy', 'Thêu họa tiết ong vàng', 'Dải Web xanh đỏ đặc trưng', 'Gót giày da rắn khác màu'] },
    { id: 31, name: 'Reebok Club C 85', price: 1950000, sale_price: 1365000, 
      image: 'img/cacmaugiay/reebok-club-c(1).jpg',
      gallery: ['img/cacmaugiay/reebok-club-c(1).jpg', 'img/cacmaugiay/reebok-club-c(2).jpg', 'img/cacmaugiay/reebok-club-c(3).jpg'],
      description: 'Phong cách tennis cổ điển, thanh lịch.', gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'other', isNew: false, isBestSeller: false, isSale: false,
      sold: 600, stock: 40, features: ['Da mềm cao cấp', 'Logo Reebok cổ điển', 'Đế thấp thoải mái', 'Lót giày đệm êm'] },
    { id: 33, name: 'Fila Disruptor II', price: 1800000, sale_price: 720000, 
      image: 'img/cacmaugiay/fila-disruptor(1).jpg',
      gallery: ['img/cacmaugiay/fila-disruptor(1).jpg', 'img/cacmaugiay/fila-disruptor(2).jpg', 'img/cacmaugiay/fila-disruptor(3).jpg'],
      description: 'Đôi giày Dad shoes đình đám với đế răng cưa.', gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'other', isNew: false, isBestSeller: true, isSale: true,
      sold: 1800, stock: 50, features: ['Đế răng cưa độc đáo', 'Da tổng hợp bền bỉ', 'Logo Fila thêu nổi bật', 'Đế cao tôn dáng'] },
    { id: 34, name: 'Vans Slip-On Checker', price: 1450000, sale_price: 1160000, 
      image: 'img/cacmaugiay/vans-slipon(1).jpg',
      gallery: ['img/cacmaugiay/vans-slipon(1).jpg', 'img/cacmaugiay/vans-slipon(2).jpg',],
      description: 'Họa tiết bàn cờ kinh điển, không cần buộc dây.', gender: 'nu', type: 'luoi', purpose: 'di-choi', brand: 'vans', isNew: false, isBestSeller: true, isSale: false,
      sold: 2500, stock: 60, features: ['Vải Canvas thoáng khí', 'Họa tiết Checkerboard', 'Cổ đệm mút êm ái', 'Đế Waffle đặc trưng'] },
    { id: 35, name: 'MLB Big Ball Chunky NY', price: 2800000, sale_price: 2100000, 
      image: 'img/cacmaugiay/mlb-chunky(1).jpg',
      gallery: ['img/cacmaugiay/mlb-chunky(1).jpg', 'img/cacmaugiay/mlb-chunky(2).jpg', 'img/cacmaugiay/mlb-chunky(3).jpg'],
      description: 'Phong cách Chunky hầm hố, hack chiều cao cực đỉnh, logo NY nổi bật.', gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'other', isNew: true, isBestSeller: true, isSale: true,
      sold: 3500, stock: 40, features: ['Đế cao 6cm tôn dáng', 'Logo NY in nhiệt sắc nét', 'Da tổng hợp dễ vệ sinh', 'Lót đệm êm ái'] },
    { id: 38, name: 'New Balance 530 White Silver', price: 2600000, sale_price: 1950000, 
      image: 'img/cacmaugiay/new-balance-530(1).jpg',
      gallery: ['img/cacmaugiay/new-balance-530(1).jpg', 'img/cacmaugiay/new-balance-530(2).jpg', 'img/cacmaugiay/new-balance-530(3).jpg'],
      description: 'Mẫu Dad shoes quốc dân, phong cách Hàn Quốc năng động, thoáng khí.', gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'other', isNew: true, isBestSeller: true, isSale: true,
      sold: 4200, stock: 50, features: ['Công nghệ đệm ABZORB', 'Lưới thoáng khí tối đa', 'Phối màu Bạc/Trắng trendy', 'Siêu nhẹ và êm ái'] },
    { id: 39, name: 'Converse Run Star Hike', price: 2800000, sale_price: 2100000, 
      image: 'img/cacmaugiay/converse-run-star(1).jpg',
      gallery: ['img/cacmaugiay/converse-run-star(1).jpg', 'img/cacmaugiay/converse-run-star(2).jpg', 'img/cacmaugiay/converse-run-star(3).jpg'],
      description: 'Hack chiều cao cực đỉnh với đế răng cưa cá tính.', gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'converse', isNew: false, isBestSeller: true, isSale: true,
      sold: 3100, stock: 35, features: ['Đế Platform răng cưa', 'Tăng chiều cao 5cm', 'Lót SmartFOAM êm chân', 'Biểu tượng ngôi sao sau gót'] },
    { id: 43, name: "Giày Nike Air Force 1 Shadow 'White Atmosphere Mint' CI0919-117", price: 3800000, sale_price: 3250000, 
      image: "img/cacmaugiay/giay-nike-af1-shadow(1).jpg",
      gallery: ["img/cacmaugiay/giay-nike-af1-shadow(1).jpg", "img/cacmaugiay/giay-nike-af1-shadow(2).jpg", "img/cacmaugiay/giay-nike-af1-shadow(3).jpg"],
      description: "Phiên bản Shadow thiết kế layer độc đáo với phối màu Mint cực xinh cho các bạn nữ.", gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'nike', isNew: true, isBestSeller: false, isSale: true,
      sold: 85, stock: 20, features: ['Thiết kế Double Swoosh', 'Đế độn nhẹ tôn dáng', 'Màu sắc tươi trẻ', 'Đệm Air êm ái'] },
    { id: 44, name: "Giày Thể Thao - Bata Nữ", price: 350000, sale_price: 250000, 
      image: "img/cacmaugiay/giay-the-thao-bata-nu(1).jpg",
      gallery: ["img/cacmaugiay/giay-the-thao-bata-nu(1).jpg", "img/cacmaugiay/giay-the-thao-bata-nu(2).jpg", "img/cacmaugiay/giay-the-thao-bata-nu(3).jpg"],
      description: "Đôi bata basic, nhẹ nhàng, phù hợp cho học sinh sinh viên đi học hàng ngày.", gender: 'nu', type: 'sneaker', purpose: 'di-hoc', brand: 'other', isNew: false, isBestSeller: true, isSale: true,
      sold: 400, stock: 100, features: ['Chất liệu vải Canvas', 'Đế cao su mềm', 'Form dáng ôm chân', 'Dễ phối đồ'] },
    { id: 45, name: "Giày nữ ulzzang đế độn Họa tiết caro", price: 550000, sale_price: 420000, 
      image: "img/cacmaugiay/giay-nu-ulzzang-caro(1).jpg",
      gallery: ["img/cacmaugiay/giay-nu-ulzzang-caro(1).jpg"],
      description: "Phong cách Ulzzang Hàn Quốc cá tính với họa tiết caro và đế độn hack chiều cao.", gender: 'nu', type: 'sneaker', purpose: 'di-choi', brand: 'other', isNew: true, isBestSeller: false, isSale: true,
      sold: 150, stock: 30, features: ['Đế độn 5cm', 'Họa tiết Caro nổi bật', 'Phong cách Hàn Quốc', 'Thoáng khí'] },

    // --- GIÀY TRẺ EM ---
    { id: 11, name: 'Giày Thể Thao Trẻ Em', price: 350000, sale_price: 280000, 
      image: 'img/cacmaugiay/the-thao-tre-em(1).jpg',
      gallery: ['img/cacmaugiay/the-thao-tre-em(1).jpg', 'img/cacmaugiay/the-thao-tre-em(2).jpg', 'img/cacmaugiay/the-thao-tre-em(3).jpg'],
      description: 'Mềm mại, an toàn cho bé.', gender: 'tre-em', type: 'sneaker', purpose: 'di-hoc', brand: 'other', isNew: true, isBestSeller: false, isSale: true,
      sold: 150, stock: 40, features: ['Quai dán tiện lợi', 'Đế mềm uốn cong tự nhiên', 'Vải lưới thoáng khí', 'Mũi giày bo tròn an toàn'] },
    { id: 12, name: 'Adidas Superstar Kids', price: 1200000, sale_price: 600000, 
      image: 'img/cacmaugiay/adidas-superstar-kids(1).jpg',
      gallery: ['img/cacmaugiay/adidas-superstar-kids(1).jpg', 'img/cacmaugiay/adidas-superstar-kids(2).jpg', 'img/cacmaugiay/adidas-superstar-kids(3).jpg'],
      description: 'Thiết kế slip-on co giãn, dễ dàng mang vào.', gender: 'tre-em', type: 'luoi', purpose: 'di-choi', brand: 'adidas', isNew: false, isBestSeller: true, isSale: false,
      sold: 300, stock: 30, features: ['Mũi giày vỏ sò bảo vệ ngón chân', 'Lót OrthoLite kháng khuẩn', 'Thiết kế Slip-on không dây', 'Chất liệu co giãn thoải mái'] },
    { id: 17, name: 'Boot Trẻ Em Ấm Áp', price: 450000, sale_price: 225000, 
      image: 'img/cacmaugiay/boot-tre-em(1).jpg',
      gallery: ['img/cacmaugiay/boot-tre-em(1).jpg', 'img/cacmaugiay/boot-tre-em(2).jpg',],
      description: 'Giữ ấm đôi chân bé trong mùa đông.', gender: 'tre-em', type: 'boot', purpose: 'di-choi', brand: 'other', isNew: true, isBestSeller: false, isSale: false,
      sold: 120, stock: 20, features: ['Lông lót bên trong ấm áp', 'Đế chống trượt an toàn', 'Chất liệu chống thấm nhẹ', 'Hình in ngộ nghĩnh'] },
];

const PRODUCTS_KEY = 'my_app_products';
const CART_KEY = 'my_app_cart';
const USERS_KEY = 'my_app_users';
const CURRENT_USER_KEY = 'my_app_current_user';
const ORDERS_KEY = 'my_app_orders';

function getProducts() {
    const storedProducts = localStorage.getItem(PRODUCTS_KEY);
    if (storedProducts) {
        return JSON.parse(storedProducts);
    } else {
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products_hardcoded));
        return products_hardcoded;
    }
}

function saveProducts(productsToSave) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(productsToSave));
}

const CATEGORIES_KEY = 'my_app_categories_list';
function getCategoriesList() {
    const defaultCats = ['sneaker', 'tay', 'luoi', 'boot'];
    const stored = localStorage.getItem(CATEGORIES_KEY);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(defaultCats));
    return defaultCats;
}

// --- FIREBASE CONFIG & AUTH FUNCTIONS ---

// CẤU HÌNH FIREBASE - Sử dụng cấu hình bạn đã cung cấp
const firebaseConfig = {
    apiKey: "AIzaSyCu0gJQAPb_ZRF22vH2EItamnieX26aWXQ",
    authDomain: "thiet-ke-ung-dung-20bd9.firebaseapp.com",
    projectId: "thiet-ke-ung-dung-20bd9",
    storageBucket: "thiet-ke-ung-dung-20bd9.firebasestorage.app",
    messagingSenderId: "177776225740",
    appId: "1:177776225740:web:aa0edf43c92d7654df8169",
    measurementId: "G-VSP99FSGYK"
};

// Khởi tạo Firebase
let auth, db;
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.firestore();
}

// --- TOAST FUNCTION ---
function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `luxury-toast`;
    toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} text-gold me-2"></i> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

async function registerUser(name, email, password) {
    try {
        email = email.trim(); // Xóa khoảng trắng thừa
        
        // 1. Tạo tài khoản Authentication
        const userCredential = await auth.createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // 2. Xác định quyền: Chỉ 'admin@gmail.com' mới được làm Admin
        const role = (email === 'admin@gmail.com') ? 'admin' : 'user';

        // 3. Lưu thông tin chi tiết vào Firestore collection 'users'
        await db.collection('users').doc(user.uid).set({
            name: name,
            email: email,
            role: role,
            createdAt: new Date().toISOString()
        });

        alert('Đăng ký thành công! Vui lòng đăng nhập.');
        return true;
    } catch (error) {
        console.error("Lỗi đăng ký:", error);
        if (error.code === 'auth/email-already-in-use') {
            alert('Email này đã được đăng ký trên hệ thống Firebase. Vui lòng đăng nhập hoặc dùng email khác.');
        } else {
            alert('Đăng ký thất bại: ' + error.message);
        }
        return false;
    }
}

async function loginUser(email, password) {
    try {
        email = email.trim();
        // 1. Đăng nhập qua Firebase Auth
        const userCredential = await auth.signInWithEmailAndPassword(email, password);
        const user = userCredential.user;

        // 2. Lấy thông tin role từ Firestore
        const userDoc = await db.collection('users').doc(user.uid).get();
        
        if (userDoc.exists) {
            const userData = userDoc.data();
            sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
            
            if (userData.role === 'admin') {
                alert('Đăng nhập quyền Quản Trị (Admin) thành công!');
                return 'admin';
            } else {
                alert(`Chào mừng ${userData.name} quay trở lại!`);
                return 'user';
            }
        } else {
            alert('Lỗi dữ liệu: Không tìm thấy thông tin người dùng.');
            return false;
        }
    } catch (error) {
        console.error("Lỗi đăng nhập:", error);
        let msg = 'Đăng nhập thất bại: ' + error.message;
        if (error.code === 'auth/invalid-email' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
            msg = 'Email hoặc mật khẩu không chính xác.';
        }
        alert(msg);
        return false;
    }
}

// --- SOCIAL & PHONE AUTH FUNCTIONS ---

async function loginWithGoogle() {
    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        const result = await auth.signInWithPopup(provider);
        const user = result.user;

        // Kiểm tra/Tạo user trong Firestore
        await syncUserToFirestore(user, user.displayName);
        
        window.location.href = 'index.html';
    } catch (error) {
        console.error("Lỗi đăng nhập Google:", error);
        alert("Không thể đăng nhập bằng Google: " + error.message);
    }
}

let confirmationResult = null;

async function sendOTP() {
    const phoneNumber = document.getElementById('phone-number').value.trim();
    if (!phoneNumber.startsWith('+')) {
        alert("Vui lòng nhập đầy đủ mã quốc gia (VD: +84...)");
        return;
    }

    try {
        const appVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', { 'size': 'invisible' });
        confirmationResult = await auth.signInWithPhoneNumber(phoneNumber, appVerifier);
        
        document.getElementById('phone-input-step').style.display = 'none';
        document.getElementById('otp-input-step').style.display = 'block';
        showToast("Đã gửi mã OTP!");
    } catch (error) {
        console.error("Lỗi gửi OTP:", error);
        alert("Lỗi gửi OTP: " + error.message);
    }
}

async function verifyOTP() {
    const code = document.getElementById('otp-code').value.trim();
    if (code.length !== 6) {
        alert("Mã OTP phải có 6 chữ số.");
        return;
    }

    try {
        const result = await confirmationResult.confirm(code);
        const user = result.user;

        // Đối với SĐT, name có thể để là Số điện thoại luôn
        await syncUserToFirestore(user, user.phoneNumber);
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('phoneLoginModal'));
        if(modal) modal.hide();
        
        window.location.href = 'index.html';
    } catch (error) {
        console.error("Lỗi xác thực OTP:", error);
        alert("Mã OTP không chính xác hoặc đã hết hạn.");
    }
}

function resetPhoneStep() {
    document.getElementById('phone-input-step').style.display = 'block';
    document.getElementById('otp-input-step').style.display = 'none';
}

async function syncUserToFirestore(user, defaultName) {
    const userDoc = await db.collection('users').doc(user.uid).get();
    let userData;

    if (!userDoc.exists) {
        userData = {
            name: defaultName || 'Khách hàng',
            email: user.email || '',
            phone: user.phoneNumber || '',
            role: (user.email === 'admin@gmail.com') ? 'admin' : 'user',
            createdAt: new Date().toISOString()
        };
        await db.collection('users').doc(user.uid).set(userData);
    } else {
        userData = userDoc.data();
    }
    
    sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
    showToast(`Chào mừng ${userData.name}!`);
    return userData;
}

// This function is called by the "Đăng Xuất" link
function logoutUser() {
    const logoutModalEl = document.getElementById('logoutConfirmModal');
    if (logoutModalEl) {
        const logoutModal = new bootstrap.Modal(logoutModalEl);
        logoutModal.show();
    } else {
        // Fallback if modal doesn't exist for some reason
        if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
            executeLogout();
        }
    }
}

// This function will be called by the modal's "Yes" button
async function executeLogout() {
    try {
        if (auth) await auth.signOut();
        sessionStorage.removeItem(CURRENT_USER_KEY);
        // Đặt cờ để hiển thị toast ở trang sau khi load lại
        localStorage.setItem('showLogoutToast', 'true');
        window.location.href = 'index.html';
    } catch (error) {
        console.error("Lỗi đăng xuất:", error);
        window.location.href = 'index.html'; // Still redirect
    }
}

// Xử lý Quên mật khẩu
async function handleForgotPassword(email) {
    if (!email) {
        alert("Vui lòng nhập email của bạn.");
        return;
    }
    try {
        await auth.sendPasswordResetEmail(email);
        alert("Email khôi phục mật khẩu đã được gửi! Vui lòng kiểm tra hộp thư đến (hoặc thư rác).");
        // Đóng modal nếu cần thiết (xử lý ở file html hoặc ở đây)
    } catch (error) {
        console.error("Lỗi reset password:", error);
        alert("Lỗi: " + error.message);
    }
}

function getCurrentUser() {
    return JSON.parse(sessionStorage.getItem(CURRENT_USER_KEY));
}

function updateAuthUI() {
    const currentUser = getCurrentUser();
    const userMenuLinks = document.getElementById('user-menu-links');
    const defaultLinks = `
        <li><a class="dropdown-item" href="login.html">Đăng Nhập</a></li>
        <li><a class="dropdown-item" href="register.html">Đăng Ký</a></li>
    `;

    if (userMenuLinks) {
        if (currentUser) {
            let adminLink = '';
            if (currentUser.role === 'admin') {
                adminLink = '<li><a class="dropdown-item" href="admin.html">Trang Admin</a></li>';
            }
            userMenuLinks.innerHTML = `
                <li><span class="dropdown-item-text">Chào, ${currentUser.name}</span></li>
                ${adminLink}
                <li><a class="dropdown-item" href="my-orders.html">Đơn hàng của bạn</a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item" href="#" onclick="logoutUser()">Đăng Xuất</a></li>
            `;
        } else {
            userMenuLinks.innerHTML = defaultLinks;
        }
    }
}

// --- CART FUNCTIONS ---

function getCart() {
    const currentUser = getCurrentUser();
    if (!currentUser) return []; // Nếu chưa đăng nhập, trả về giỏ hàng rỗng
    const userCartKey = `${CART_KEY}_${currentUser.email}`; // Key riêng theo email
    return JSON.parse(localStorage.getItem(userCartKey)) || [];
}

function saveCart(cart) {
    const currentUser = getCurrentUser();
    if (currentUser) {
        const userCartKey = `${CART_KEY}_${currentUser.email}`;
        localStorage.setItem(userCartKey, JSON.stringify(cart));
    }
    updateCartCount();
}

function addToCart(productId, size = null) {
    if (!getCurrentUser()) {
        alert('Vui lòng đăng nhập để mua hàng!');
        window.location.href = 'login.html';
        return;
    }

    // --- KIỂM TRA SIZE ---
    // Nếu chưa có size (bấm từ trang danh sách), hiện Modal chọn size
    if (!size) {
        const modalEl = document.getElementById('sizeSelectionModal');
        if (modalEl) {
            // Lưu ID sản phẩm đang chọn vào modal để lát nữa dùng
            modalEl.setAttribute('data-product-id', productId);
            
            const modal = new bootstrap.Modal(modalEl);
            modal.show();
            return; // Dừng lại tại đây, không thêm vào giỏ ngay
        } else {
            // Fallback nếu không tìm thấy modal (mặc định size 41)
            size = "41"; 
        }
    }

    const cart = getCart();
    const product = getProducts().find(p => p.id === productId);
    
    // Tìm sản phẩm trùng ID và trùng Size (nếu có size)
    const existingItem = cart.find(item => item.id === productId && item.size === size);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        
        const priceToUse = (product.sale_price && product.sale_price < product.price) ? product.sale_price : product.price;
        // Thêm thuộc tính selected: true mặc định
        cart.push({ ...product, price: priceToUse, quantity: 1, size: size, selected: true });
    }

    saveCart(cart);
    alert(`${product.name} đã được thêm vào giỏ hàng!`);
    updateCartCount();

    // Hiệu ứng rung icon giỏ hàng
    const cartBtn = document.querySelector('.nav-icon-btn .fa-shopping-cart')?.parentElement;
    if (cartBtn) {
        cartBtn.classList.remove('cart-vibrate');
        void cartBtn.offsetWidth; // Trigger reflow
        cartBtn.classList.add('cart-vibrate');
    }
}

// --- HÀM MUA NGAY (CHUYỂN ĐẾN THANH TOÁN) ---
function buyNow(productId, size = "41") {
    if (!getCurrentUser()) {
        alert('Vui lòng đăng nhập để mua hàng!');
        window.location.href = 'login.html';
        return;
    }

    const cart = getCart();
    const product = getProducts().find(p => p.id === productId);
    
    // Bỏ chọn tất cả các sản phẩm cũ trong giỏ để chỉ thanh toán món này
    cart.forEach(item => item.selected = false);

    const existingItem = cart.find(item => item.id === productId && item.size === size);
    if (existingItem) {
        existingItem.selected = true;
    } else {
        const priceToUse = (product.sale_price && product.sale_price < product.price) ? product.sale_price : product.price;
        cart.push({ ...product, price: priceToUse, quantity: 1, size: size, selected: true });
    }

    saveCart(cart);
    window.location.href = 'checkout.html';
}

// --- HÀM XỬ LÝ KHI CHỌN SIZE TỪ MODAL ---
function confirmSizeSelection() {
    const modalEl = document.getElementById('sizeSelectionModal');
    const selectEl = document.getElementById('quick-size-select');
    
    if (modalEl && selectEl) {
        const productId = parseInt(modalEl.getAttribute('data-product-id'));
        const selectedSize = selectEl.value;
        
        // Ẩn modal
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal.hide();
        
        // Gọi lại hàm thêm giỏ hàng với size đã chọn
        addToCart(productId, selectedSize);
    }
}

function removeFromCart(index) {
    let cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart(); 
}

function changeQuantity(index, change) {
    let cart = getCart();
    const item = cart[index];

    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            
            cart.splice(index, 1);
        }
    }
    saveCart(cart);
    renderCart(); // Tải lại giao diện giỏ hàng
}

function updateCartItemSize(index, newSize) {
    let cart = getCart();
    if (cart[index]) {
        cart[index].size = newSize; // Cập nhật size mới
        saveCart(cart);
        // Không cần render lại toàn bộ để tránh giật, hoặc render lại để cập nhật UI nếu cần
    }
}

// --- NEW CART FUNCTIONS (SELECTION) ---

function toggleCartItem(index) {
    let cart = getCart();
    if (cart[index]) {
        cart[index].selected = !cart[index].selected;
        saveCart(cart);
        renderCart();
    }
}

function toggleAllCartItems(isChecked) {
    let cart = getCart();
    cart.forEach(item => item.selected = isChecked);
    saveCart(cart);
    renderCart();
}

function proceedToCheckout() {
    const cart = getCart();
    const hasSelected = cart.some(item => item.selected);
    
    if (!hasSelected) {
        alert("Vui lòng chọn ít nhất một sản phẩm để thanh toán.");
        return;
    }
    window.location.href = "checkout.html";
}

function updateCartCount() {
    const cart = getCart();
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
    }
}

function clearCart() {
    const currentUser = getCurrentUser();
    if (currentUser) {
        const userCartKey = `${CART_KEY}_${currentUser.email}`;
        localStorage.removeItem(userCartKey);
    }
    updateCartCount();
}

async function saveOrder(customerInfo, paymentMethod, note) {
    const cart = getCart();
    // Chỉ lấy sản phẩm được chọn
    const selectedItems = cart.filter(item => item.selected);
    const remainingItems = cart.filter(item => !item.selected);

    if (selectedItems.length === 0) return;

    const currentUser = getCurrentUser(); // Check for logged in user

    const newOrder = {
        id: Date.now(),
        date: new Date().toLocaleString('vi-VN'),
        customer: customerInfo,
        paymentMethod: paymentMethod,
        note: note,
        items: selectedItems,
        total: selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
        status: 'Mới',
        userEmail: currentUser ? currentUser.email : null,
        timestamp: firebase.firestore.FieldValue.serverTimestamp() // Dùng thời gian server để chính xác hơn
    };

    try {
        if (!db) throw new Error("Database chưa sẵn sàng");
        await db.collection('orders').add(newOrder);
        
        // Lưu lại các sản phẩm CHƯA chọn vào giỏ hàng
        saveCart(remainingItems);
        updateCartCount();
        return true;
    } catch (error) {
        console.error("Lỗi lưu đơn hàng:", error);
        return false;
    }
}

// --- RENDER FUNCTIONS ---

function formatPrice(price) {
    return price.toLocaleString('vi-VN');
}

function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

function renderProducts(containerId, productsToRender) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = ''; // Xóa nội dung cũ để render lại

    if (!productsToRender || productsToRender.length === 0) {
        container.innerHTML = '<p class="col-12 text-center">Không tìm thấy sản phẩm nào phù hợp.</p>';
        return;
    }
    
    productsToRender.forEach(product => {
        
        let priceHtml = '';
        let discountBadgeHtml = ''; // For discount percentage
        let statusBadgeHtml = ''; // For NEW/SALE status

        // Determine status badge
        if (product.isNew) {
            statusBadgeHtml = `<span class="product-status-badge new">MỚI</span>`;
        } else if (product.isSale) { // Only show sale badge if not new
            statusBadgeHtml = `<span class="product-status-badge sale">SALE</span>`;
        }
        
        if (product.sale_price && product.sale_price < product.price) {
            const discountPercent = Math.round(((product.price - product.sale_price) / product.price) * 100);
            discountBadgeHtml = `<span class="discount-badge">-${discountPercent}%</span>`;
            priceHtml = `
                <p class="card-text mb-1">
                    <span class="text-danger fw-bold">${formatPrice(product.sale_price)} VND</span>
                    <span class="text-muted text-decoration-line-through ms-2 small">${formatPrice(product.price)} VND</span>
                </p>
            `;
        } else {
            priceHtml = `<p class="card-text text-danger fw-bold mb-1">${formatPrice(product.price)} VND</p>`;
        }

        // Static 5-star rating for now, as product data doesn't include rating
        const starRatingHtml = `
            <div class="product-rating">
                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
            </div>
        `;

        const productCard = `
            <div class="col-6 col-md-6 col-lg-3 mb-4 fade-in-scroll"> <!-- Grid 4 cột -->
                <div class="card h-100 position-relative">
                    ${statusBadgeHtml}
                    ${discountBadgeHtml}
                    <a href="product-detail.html?id=${product.id}">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}" onerror="this.onerror=null; this.src='img/logo.jpg'">
                    </a>
                    <div class="card-body d-flex flex-column">
                        <a href="product-detail.html?id=${product.id}" class="text-decoration-none"><h5 class="card-title">${product.name}</h5></a>
                        ${starRatingHtml}
                        ${priceHtml}
                        <!-- <p class="card-text"><small class="text-muted">Đã bán: ${product.sold}</small></p> -->
                        <button class="btn-add-cart mt-auto" onclick="addToCart(${product.id})">THÊM VÀO GIỎ</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += productCard;
    });
    
    
    const cards = container.querySelectorAll('.fade-in-scroll');
    cards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.1}s`;
        card.style.opacity = '0';
    });
}


function togglePasswordVisibility(id) {
    const input = document.getElementById(id);
    const icon = event.target;
    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}

function filterAdminOrders() {
    const val = document.getElementById('admin-order-search').value.toLowerCase();
    const rows = document.querySelectorAll('#admin-order-table tr');
    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(val) ? '' : 'none';
    });
}
function renderProductDetail() {
    const container = document.getElementById('product-detail-container');
    if (!container) return;

    const id = parseInt(getQueryParam('id'));
    const product = getProducts().find(p => p.id === id);

    if (!product) {
        container.innerHTML = '<p class="text-center">Sản phẩm không tồn tại.</p>';
        return;
    }

   
    const mainImage = product.image;

    // Generate Gallery HTML
    let galleryHtml = '';
    if (product.gallery && product.gallery.length > 0) {
        galleryHtml = '<div class="product-gallery-thumbnails d-flex mt-2 gap-2 justify-content-center">';
        product.gallery.forEach((img, index) => {
             galleryHtml += `<img src="${img}" class="img-thumbnail ${index === 0 ? 'active' : ''}" onclick="document.getElementById('main-product-image').src='${img}'" style="width: 80px; height: 80px; object-fit: contain; object-position: center; cursor: pointer;" onerror="this.onerror=null; this.src='img/logo.jpg'">`;
        });
        galleryHtml += '</div>';
    }

 
    let priceDisplay = `<h3 class="text-danger fw-bold mb-4">${formatPrice(product.price)} VND</h3>`;
    if (product.sale_price && product.sale_price < product.price) {
        const discountPercent = Math.round(((product.price - product.sale_price) / product.price) * 100);
        priceDisplay = `
            <h3 class="mb-4">
                <span class="text-danger fw-bold me-2">${formatPrice(product.sale_price)} VND</span>
                <span class="text-muted text-decoration-line-through fs-5">${formatPrice(product.price)} VND</span>
                <span class="badge bg-danger ms-2 fs-6">-${discountPercent}%</span>
            </h3>
        `;
    }

    // Generate UI
    container.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${mainImage}" class="img-fluid rounded shadow-lg" id="main-product-image" alt="${product.name}" style="width: 100%; max-height: 500px; object-fit: contain; object-position: center;" onerror="this.onerror=null; this.src='img/logo.jpg'">
                ${galleryHtml}
            </div>
            <div class="col-md-6">
                <h2 class="fw-bold">${product.name}</h2>
                <p class="text-muted">Mã SP: #${product.id} | Hãng: <span class="text-uppercase">${product.brand}</span></p>
                ${priceDisplay}
                
                <div class="d-flex align-items-center mb-4">
                    <span class="badge bg-success me-3">Còn hàng: ${product.stock}</span>
                    <span class="text-muted">Đã bán: ${product.sold}</span>
                </div>

                <h5 class="mb-2">Đặc điểm nổi bật:</h5>
                <ul class="list-group list-group-flush mb-3">
                    ${product.features ? product.features.map(f => `<li class="list-group-item px-0 py-1 border-0"><small>✔️ ${f}</small></li>`).join('') : ''}
                </ul>

                <p>${product.description}</p>
                
                <div class="mb-4">
                    <label class="form-label fw-bold">Chọn Size:</label>
                    <select class="form-select w-50" id="size-select">
                        <option value="38">38</option>
                        <option value="39">39</option>
                        <option value="40">40</option>
                        <option value="41" selected>41</option>
                        <option value="42">42</option>
                        <option value="43">43</option>
                    </select>
                </div>

                <div class="d-flex gap-2 mt-4">
                    <button class="btn btn-luxury-buy btn-lg flex-grow-1" onclick="buyNow(${product.id}, document.getElementById('size-select').value)">MUA NGAY</button>
                    <button class="btn btn-outline-dark btn-lg flex-grow-1" onclick="addToCart(${product.id}, document.getElementById('size-select').value)">THÊM VÀO GIỎ</button>
                </div>
                <div class="mt-3">
                    <a href="products.html" class="text-muted small text-decoration-none"><i class="fas fa-arrow-left"></i> Tiếp tục xem sản phẩm khác</a>
                </div>
            </div>
        </div>
        <div class="row mt-5">
            <div class="col-12">
                <hr>
                <h4 class="fw-bold mb-4">ĐÁNH GIÁ SẢN PHẨM</h4>
                <div id="reviews-list" class="mb-5">
                    <p class="text-muted">Đang tải đánh giá...</p>
                </div>
                
                <div id="review-form-container" class="bg-light p-4 rounded">
                    <h5>Gửi đánh giá của bạn</h5>
                    <div id="auth-check-review">
                        <p>Vui lòng <a href="login.html">đăng nhập</a> để viết đánh giá.</p>
                    </div>
                    <form id="review-form" style="display:none;" onsubmit="submitReview(event, ${product.id})">
                        <div class="mb-3">
                            <label class="form-label d-block">Mức độ hài lòng:</label>
                            <div class="rating-input">
                                <input type="radio" name="rating" value="5" id="star5" required><label for="star5" class="fas fa-star"></label>
                                <input type="radio" name="rating" value="4" id="star4"><label for="star4" class="fas fa-star"></label>
                                <input type="radio" name="rating" value="3" id="star3"><label for="star3" class="fas fa-star"></label>
                                <input type="radio" name="rating" value="2" id="star2"><label for="star2" class="fas fa-star"></label>
                                <input type="radio" name="rating" value="1" id="star1"><label for="star1" class="fas fa-star"></label>
                            </div>
                        </div>
                        <div class="mb-3">
                            <label for="review-comment" class="form-label">Nhận xét:</label>
                            <textarea class="form-control" id="review-comment" rows="3" placeholder="Chia sẻ cảm nhận của bạn về sản phẩm..." required></textarea>
                        </div>
                        <button type="submit" class="btn btn-dark">Gửi Đánh Giá</button>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    loadReviews(product.id);
    checkReviewAuth();
    
    renderRelatedProducts(product);
    // Lưu vào lịch sử đã xem
    addToRecentlyViewed(product.id);
}

function addToRecentlyViewed(productId) {
    let viewed = JSON.parse(localStorage.getItem('recently_viewed')) || [];
    // Xóa nếu đã tồn tại để đẩy lên đầu
    viewed = viewed.filter(id => id !== productId);
    viewed.unshift(productId);
    // Chỉ giữ tối đa 4 sản phẩm
    localStorage.setItem('recently_viewed', JSON.stringify(viewed.slice(0, 4)));
}

function renderRecentlyViewed() {
    const container = document.getElementById('recently-viewed-products');
    const section = document.getElementById('recently-viewed-section');
    if (!container) return;

    const viewedIds = JSON.parse(localStorage.getItem('recently_viewed')) || [];
    if (viewedIds.length === 0) return;

    const allProducts = getProducts();
    const viewedProducts = viewedIds.map(id => allProducts.find(p => p.id === id)).filter(p => p);

    if (viewedProducts.length > 0) {
        section.classList.remove('d-none');
        renderProducts('recently-viewed-products', viewedProducts);
    }
}
function checkReviewAuth() {
    const user = getCurrentUser();
    const authMsg = document.getElementById('auth-check-review');
    const form = document.getElementById('review-form');
    if (user && form && authMsg) {
        authMsg.style.display = 'none';
        form.style.display = 'block';
    }
}

async function loadReviews(productId) {
    const reviewsContainer = document.getElementById('reviews-list');
    if (!reviewsContainer) return;

    // --- KHO DỮ LIỆU ĐÁNH GIÁ PHONG PHÚ ---
    const reviewPool = [
        { name: "Nguyễn Văn Hùng", stars: 5, comment: "Giày đi cực êm, form lên chân rất đẹp. Đáng tiền!", date: "1 ngày trước" },
        { name: "Lê Thị Thảo", stars: 4, comment: "Màu sắc y hình, đóng gói rất cẩn thận và chuyên nghiệp.", date: "3 ngày trước" },
        { name: "Trần Minh Quang", stars: 5, comment: "Đã mua lần 2, chất lượng da vẫn tuyệt vời như vậy.", date: "5 ngày trước" },
        { name: "Phạm Tuấn Anh", stars: 5, comment: "Đế giày bám đường tốt, rất thích hợp cho vận động mạnh.", date: "1 tuần trước" },
        { name: "Đặng Thu Hà", stars: 4, comment: "Tư vấn size chuẩn, mình mang rất vừa vặn.", date: "2 ngày trước" },
        { name: "Vũ Đức Thịnh", stars: 5, comment: "Hàng chính hãng, check code chuẩn. Sẽ ủng hộ shop dài dài.", date: "4 ngày trước" },
        { name: "Hoàng Gia Bảo", stars: 3, comment: "Giày đẹp nhưng shipper giao hàng hơi lâu một chút.", date: "6 ngày trước" },
        { name: "Bùi Tuyết Mai", stars: 5, comment: "Mua tặng người yêu, anh ấy khen mãi không thôi.", date: "10 ngày trước" }
    ];

    // Thuật toán chọn 3 đánh giá ngẫu nhiên nhưng cố định theo từng ID sản phẩm
    const startIndex = (productId * 2) % reviewPool.length;
    const selectedFake = [
        reviewPool[startIndex],
        reviewPool[(startIndex + 1) % reviewPool.length],
        reviewPool[(startIndex + 2) % reviewPool.length]
    ];

    let allReviews = [...selectedFake.map(r => ({ userName: r.name, rating: r.stars, comment: r.comment, date: r.date, isFake: true }))];

    try {
        if (db) {
            const snapshot = await db.collection('reviews').where('productId', '==', productId).get();
            snapshot.forEach(doc => {
                const data = doc.data();
                allReviews.unshift({ 
                    userName: data.userName, 
                    rating: data.rating, 
                    comment: data.comment, 
                    adminReply: data.adminReply || null,
                    date: new Date(data.timestamp).toLocaleDateString('vi-VN'),
                    isFake: false 
                });
            });
        }

        // --- 1. TÍNH TOÁN THỐNG KÊ ---
        const total = allReviews.length;
        const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        let sumStars = 0;
        allReviews.forEach(r => {
            counts[r.rating]++;
            sumStars += r.rating;
        });
        const avgScore = (sumStars / total).toFixed(1);

        // --- 2. RENDER BẢNG TỔNG HỢP ---
        let summaryHtml = `
            <div class="rating-summary-box row g-0">
                <div class="col-md-4 text-center d-flex flex-column justify-content-center border-end">
                    <div class="rating-avg-score fw-bold">${avgScore}</div>
                    <div class="text-warning my-2">
                        ${'<i class="fas fa-star"></i>'.repeat(Math.floor(avgScore))}
                        ${avgScore % 1 >= 0.5 ? '<i class="fas fa-star-half-alt"></i>' : (avgScore < 5 ? '<i class="far fa-star"></i>' : '')}
                    </div>
                    <div class="text-muted small">${total} nhận xét khách quan</div>
                </div>
                <div class="col-md-8 ps-md-4 py-2">
                    ${[5, 4, 3, 2, 1].map(star => {
                        const percentage = total > 0 ? (counts[star] / total * 100).toFixed(0) : 0;
                        return `
                            <div class="rating-bar-item">
                                <span class="small fw-bold" style="width: 45px;">${star} sao</span>
                                <div class="rating-progress">
                                    <div class="rating-progress-fill" style="width: ${percentage}%"></div>
                                </div>
                                <span class="small text-muted" style="width: 35px;">${percentage}%</span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;

        // --- 3. RENDER DANH SÁCH BÌNH LUẬN ---
        let listHtml = '';
        allReviews.forEach(rev => {
            const starsHtml = '<span class="ms-2 d-inline-flex align-items-center">' + '<i class="fas fa-star text-warning" style="font-size: 0.85rem; margin-right: 2px;"></i>'.repeat(rev.rating) + '<i class="far fa-star text-muted" style="font-size: 0.85rem; margin-right: 2px;"></i>'.repeat(5 - rev.rating) + '</span>';
            listHtml += `
                <div class="review-item luxury-review-boxed">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <div class="text-dark fw-bold d-flex align-items-center">
                            <span>${rev.userName}</span> ${starsHtml}
                        </div>
                        <span class="review-meta">${rev.date}</span>
                    </div>
                    <div class="small text-success mb-2"><i class="fas fa-check-circle"></i> Đã mua hàng tại Luxury Shoes</div>
                    <p class="mb-0 mt-2">${rev.comment}</p>
                    ${rev.adminReply ? `
                        <div class="admin-reply-box mt-3 ms-4 p-3 bg-light border-start border-gold border-3">
                            <div class="fw-bold mb-1"><i class="fas fa-store me-2 text-gold"></i>Luxury Shoes Phản Hồi:</div>
                            <div class="small text-secondary">${rev.adminReply}</div>
                        </div>
                    ` : ''}
                </div>
            `;
        });

        reviewsContainer.innerHTML = summaryHtml + listHtml;
    } catch (error) {
        console.error("Lỗi tải đánh giá:", error);
        reviewsContainer.innerHTML = '<p class="text-center text-muted">Không thể kết nối dữ liệu đánh giá.</p>';
    }
}

// --- GIẢ LẬP THÔNG BÁO ĐƠN HÀNG MỚI (SALES POP) ---
function initSalesPop() {
    const names = ["Nguyễn An", "Trần Bình", "Lê Chi", "Hoàng Dũng", "Phạm Giang", "Vũ Hải", "Đặng Khánh"];
    const products = getProducts();
    
    let notifEl = document.getElementById('sales-pop');
    if (!notifEl) {
        notifEl = document.createElement('div');
        notifEl.className = 'order-notif';
        notifEl.id = 'sales-pop';
        document.body.appendChild(notifEl);
    }

    setInterval(() => {
        const randomName = names[Math.floor(Math.random() * names.length)];
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        
        notifEl.innerHTML = `
            <img src="${randomProduct.image}" class="notif-img" onerror="this.src='img/logo.jpg'">
            <div class="notif-content">
                <strong>${randomName}</strong> vừa đặt mua <br>
                <span class="text-gold">${randomProduct.name}</span>
                <div class="notif-time">vừa xong</div>
            </div>
        `;
        
        notifEl.classList.add('active');
        
        setTimeout(() => {
            notifEl.classList.remove('active');
        }, 5000);

    }, 25000);
}

// Khởi tạo Sales Pop khi trang đã sẵn sàng
document.addEventListener('DOMContentLoaded', () => {
    initSalesPop();
    initGoldDust();
    
    // 1. Ẩn Preloader sau khi trang tải xong
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => { preloader.style.opacity = '0'; preloader.style.visibility = 'hidden'; }, 1000);
    }
    // 2. Hiển thị sản phẩm đã xem tại trang chủ
    renderRecentlyViewed();
});

function initGoldDust() {
    const container = document.querySelector('.gold-dust-container');
    if (!container) return;
    
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.className = 'dust-particle';
        const size = Math.random() * 4 + 2 + 'px';
        particle.style.width = size;
        particle.style.height = size;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.bottom = '-' + (Math.random() * 20) + '%';
        particle.style.animationDuration = Math.random() * 4 + 4 + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.boxShadow = '0 0 10px #D4AF37';
        container.appendChild(particle);
    }
}

async function submitReview(event, productId) {
    event.preventDefault();
    const user = getCurrentUser();
    if (!user) return;

    const comment = document.getElementById('review-comment').value;
    const ratingEl = document.querySelector('input[name="rating"]:checked');
    const rating = ratingEl ? ratingEl.value : 5;

    if (!db) {
        alert("Hệ thống đánh giá đang được khởi tạo hoặc thiếu thư viện hỗ trợ. Vui lòng kiểm tra lại kết nối!");
        return;
    }

    try {
        await db.collection('reviews').add({
            productId: productId,
            userId: auth.currentUser.uid,
            userName: user.name,
            rating: parseInt(rating),
            comment: comment,
            timestamp: new Date().toISOString()
        });

        showToast('Cảm ơn bạn đã đánh giá sản phẩm!');
        document.getElementById('review-form').reset();
        loadReviews(productId); // Tải lại danh sách
    } catch (error) {
        console.error("Lỗi gửi đánh giá:", error);
        alert('Không thể gửi đánh giá: ' + error.message);
    }
}

function renderRelatedProducts(currentProduct) {
    const container = document.getElementById('related-products-wrapper');
    if (!container) return;

    
    const related = getProducts().filter(p => 
        p.id !== currentProduct.id && 
        (p.type === currentProduct.type || p.gender === currentProduct.gender)
    );

    
    const limit = 8;
    const productsToShow = related.slice(0, limit);

    if (productsToShow.length === 0) {
        container.innerHTML = '<p class="text-muted">Chưa có sản phẩm liên quan.</p>';
        return;
    }

    container.innerHTML = productsToShow.map(product => {
        let priceHtml = '';
        let badgeHtml = '';

        if (product.sale_price && product.sale_price < product.price) {
            priceHtml = `
                <span class="text-danger fw-bold">${formatPrice(product.sale_price)} đ</span>
                <span class="text-muted text-decoration-line-through small ms-1">${formatPrice(product.price)} đ</span>
            `;
            badgeHtml = `<span class="position-absolute top-0 start-0 badge bg-danger m-2">Sale</span>`;
        } else {
            priceHtml = `<span class="text-danger fw-bold">${formatPrice(product.price)} đ</span>`;
        }

        return `
            <div class="col-10 col-sm-6 col-md-4 col-lg-3" style="white-space: normal;">
                <div class="card h-100 border shadow-sm">
                    ${badgeHtml}
                    <a href="product-detail.html?id=${product.id}">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 180px; object-fit: contain;" onerror="this.onerror=null; this.src='img/logo.jpg'">
                    </a>
                    <div class="card-body p-3 d-flex flex-column">
                        <a href="product-detail.html?id=${product.id}" class="text-decoration-none text-dark mb-2">
                            <h6 class="card-title text-truncate" title="${product.name}">${product.name}</h6>
                        </a>
                        <div class="mt-auto">
                            ${priceHtml}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderCart() {
    const cart = getCart();
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total');
    const orderBtn = document.getElementById('btn-order');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p class="text-center">Giỏ hàng của bạn đang trống.</p>';
        if (orderBtn) orderBtn.classList.add('disabled'); 
        if (totalEl) totalEl.textContent = '0';
        return;
    } else {
        if (orderBtn) orderBtn.classList.remove('disabled'); 
    }

    let total = 0;
    let itemsHtml = `
        <table class="table align-middle cart-luxury-table">
            <thead>
                <tr>
                    <th style="width: 40px;"><input type="checkbox" class="form-check-input" id="select-all" onchange="toggleAllCartItems(this.checked)" ${cart.every(i => i.selected) ? 'checked' : ''}></th>
                    <th style="min-width: 300px;">Sản phẩm</th>
                    <th>Đơn giá</th>
                    <th class="text-center" style="width: 150px;">Số lượng</th>
                    <th>Thành tiền</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
    `;

    cart.forEach((item, index) => {
        // Mặc định selected là true nếu chưa có
        if (item.selected === undefined) item.selected = true;
        
        const subtotal = item.price * item.quantity;
        if (item.selected) {
            total += subtotal;
        }

        itemsHtml += `
            <tr>
                <td>
                    <input type="checkbox" class="form-check-input cart-item-checkbox" 
                           ${item.selected ? 'checked' : ''} 
                           onchange="toggleCartItem(${index})">
                </td>
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${item.image}" alt="${item.name}" style="width: 100px; height: 100px; object-fit: contain; border-radius: 10px; margin-right: 20px; background: #f9f9f9; padding: 5px;" onerror="this.onerror=null; this.src='img/logo.jpg'">
                        <div class="d-flex flex-column">
                            <span class="cart-item-title">${item.name}</span>
                        ${item.size ? `
                            <select class="form-select form-select-sm d-inline-block w-auto border-gold mt-1" 
                                    onchange="updateCartItemSize(${index}, this.value)">
                                ${[38,39,40,41,42,43].map(s => `
                                    <option value="${s}" ${item.size == s ? 'selected' : ''}>Size ${s}</option>
                                `).join('')}
                            </select>
                        ` : ''}
                        </div>
                    </div>
                </td>
                <td class="cart-item-price">${formatPrice(item.price)} VND</td>
                <td class="text-center">
                    <div class="input-group justify-content-center qty-control-luxury">
                        <button class="btn btn-link text-dark text-decoration-none px-3 fw-bold" type="button" onclick="changeQuantity(${index}, -1)">-</button>
                        <input type="text" class="form-control border-0 bg-transparent text-center fw-bold" value="${item.quantity}" readonly style="max-width: 50px; font-size: 1.2rem;">
                        <button class="btn btn-link text-dark text-decoration-none px-3 fw-bold" type="button" onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                </td>
                <td class="cart-item-subtotal">${formatPrice(subtotal)} VND</td>
                <td>
                    <button class="btn btn-outline-danger btn-sm rounded-pill px-3" onclick="removeFromCart(${index})"><i class="fas fa-trash-alt me-1"></i> Xóa</button>
                </td>
            </tr>
        `;
    });

    itemsHtml += '</tbody></table>';
    container.innerHTML = itemsHtml;
    if (totalEl) totalEl.textContent = formatPrice(total);
    
    // Cập nhật trạng thái nút Đặt hàng
    if (orderBtn) {
        if (total === 0) {
            orderBtn.classList.add('disabled');
            orderBtn.removeAttribute('onclick');
        } else {
            orderBtn.classList.remove('disabled');
            orderBtn.setAttribute('onclick', 'proceedToCheckout()');
            // Xóa href để dùng onclick
            orderBtn.removeAttribute('href');
        }
    }
}

// --- RENDER CHECKOUT (NEW) ---
function renderCheckoutSummary() {
    const container = document.getElementById('checkout-items-list');
    const totalEl = document.getElementById('checkout-total');
    const subtotalEl = document.getElementById('checkout-subtotal');
    if (!container) return;

    const cart = getCart();
    const selectedItems = cart.filter(item => item.selected);
    
    if (selectedItems.length === 0) {
        window.location.href = 'cart.html'; // Quay lại nếu không có gì để mua
        return;
    }

    let total = 0;
    let html = '';

    selectedItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
            <div class="d-flex align-items-center mb-3 border-bottom pb-3">
                <div class="position-relative me-3">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 6px; border: 1px solid #eee;" onerror="this.onerror=null; this.src='img/logo.jpg'">
                    <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-secondary">${item.quantity}</span>
                </div>
                <div class="flex-grow-1">
                    <h6 class="mb-0 small fw-bold">${item.name}</h6>
                    ${item.size ? `<small class="text-muted">Size: ${item.size}</small>` : ''}
                </div>
                <div class="text-end">
                    <span class="text-danger fw-bold small">${formatPrice(itemTotal)} đ</span>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    if (subtotalEl) subtotalEl.textContent = formatPrice(total) + ' đ';
    if (totalEl) totalEl.textContent = formatPrice(total) + ' đ'; // Có thể cộng ship ở đây nếu muốn
}

// --- ADMIN FUNCTIONS ---

async function renderAdminDashboard() {
    const productTable = document.getElementById('admin-product-table');
    const orderTable = document.getElementById('admin-order-table');
    
    // 1. Render Product Stock
    if (productTable) {
        let html = '';
        getProducts().forEach((p, index) => {
           
            let currentDiscount = 0;
            if (p.sale_price && p.sale_price < p.price) {
                currentDiscount = Math.round(((p.price - p.sale_price) / p.price) * 100);
            }

            html += `
                <tr id="product-row-${p.id}">
                    <td>${p.id}</td>
                    <td><img src="${p.image}" style="width: 40px; height: 40px; object-fit: contain;" class="me-2"> <strong>${p.name}</strong></td>
                    <td><input type="number" class="form-control form-control-sm" id="price-${p.id}" value="${p.price}"></td>
                    <td><input type="number" class="form-control form-control-sm" id="sale_price-${p.id}" value="${p.sale_price || ''}" placeholder="Giá sale"></td>
                    <td><input type="number" class="form-control form-control-sm" id="discount-${p.id}" value="${currentDiscount}" placeholder="%"></td>
                    <td><input type="number" class="form-control form-control-sm" id="sold-${p.id}" value="${p.sold}"></td>
                    <td><input type="number" class="form-control form-control-sm" id="stock-${p.id}" value="${p.stock}"></td>
                    <td><button class="btn btn-sm btn-primary w-100" onclick="updateProduct(${p.id})">Lưu</button></td>
                </tr>
            `;
        });
        productTable.innerHTML = html;
    }

    // 2. Render Orders from Firebase - Lấy dữ liệu một lần cho toàn bộ Dashboard
    let orders = [];
    if (db) {
        const snapshot = await db.collection('orders').orderBy('id', 'desc').get();
        snapshot.forEach(doc => orders.push({ f_id: doc.id, ...doc.data() }));
    }

    if (orderTable) {
        if (orders.length === 0) {
            orderTable.innerHTML = '<tr><td colspan="7" class="text-center">Chưa có đơn hàng nào.</td></tr>';
        } else {
            let html = '';
            orders.forEach(order => {
                const itemsSummary = order.items.map(i => `${i.name} (x${i.quantity})`).join(', ');
                
                const deleteDisabled = order.status === 'Hủy' ? '' : 'disabled';
                const deleteBtnClass = order.status === 'Hủy' ? 'btn-danger' : 'btn-secondary';
                
                html += `
                    <tr>
                        <td>#${order.id}</td>
                        <td>
                            <strong>${order.customer.name}</strong><br>
                            <small>${order.customer.phone}</small>
                        </td>
                        <td>${itemsSummary}</td>
                        <td>${formatPrice(order.total)} đ</td>
                        <td>${order.date}</td>
                        <td>
                            <select class="form-select form-select-sm" onchange="updateOrderStatus('${order.f_id}', this.value)" style="min-width: 130px; border-color: #D4AF37;">
                                <option value="Mới" ${order.status === 'Mới' ? 'selected' : ''}>Mới</option>
                                <option value="Đang xác nhận" ${order.status === 'Đang xác nhận' ? 'selected' : ''}>Đang xác nhận</option>
                                <option value="Đang giao" ${order.status === 'Đang giao' ? 'selected' : ''}>Đang giao</option>
                                <option value="Hoàn thành" ${order.status === 'Hoàn thành' ? 'selected' : ''}>Hoàn thành</option>
                                <option value="Hủy" ${order.status === 'Hủy' ? 'selected' : ''}>Hủy</option>
                            </select>
                        </td>
                        <td>
                            <button class="btn btn-sm ${deleteBtnClass}" onclick="deleteOrder('${order.f_id}')" ${deleteDisabled}><i class="fas fa-trash"></i></button>
                        </td>
                    </tr>
                `;
            });
            orderTable.innerHTML = html;
        }
    }
    
    // Update Admin Stats
    const totalOrdersEl = document.getElementById('total-orders');
    const totalRevenueEl = document.getElementById('total-revenue');
    const weeklyRevenueEl = document.getElementById('weekly-revenue');
    const monthlyRevenueEl = document.getElementById('monthly-revenue');
    const totalSoldEl = document.getElementById('total-sold-products');
    
    if(totalOrdersEl) {
        totalOrdersEl.innerText = orders.length;
        
        // --- CẤU HÌNH NGÀY BẮT ĐẦU TÍNH: 21-04-2026 ---
        const REVENUE_START_DATE = new Date('2026-04-21T00:00:00').getTime();
        const validOrders = orders.filter(o => o.status !== 'Hủy' && o.id >= REVENUE_START_DATE);

        // Tính doanh thu tổng
        const revenue = validOrders.reduce((sum, o) => sum + o.total, 0);
        if(totalRevenueEl) totalRevenueEl.innerText = formatPrice(revenue) + ' đ';

        // Tính lợi nhuận (Giả định 30% doanh thu là lãi)
        const profit = Math.round(revenue * 0.3);
        const totalProfitEl = document.getElementById('total-profit');
        if(totalProfitEl) totalProfitEl.innerText = formatPrice(profit) + ' đ';

        // Doanh thu tuần (7 ngày qua)
        const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
        const weeklyOrders = validOrders.filter(o => o.id >= sevenDaysAgo);
        const weeklyRevenue = weeklyOrders.reduce((sum, o) => sum + o.total, 0);
        if(weeklyRevenueEl) weeklyRevenueEl.innerText = formatPrice(weeklyRevenue) + ' đ';
        if(document.getElementById('table-weekly-rev')) document.getElementById('table-weekly-rev').innerText = formatPrice(weeklyRevenue) + ' đ';
        if(document.getElementById('table-weekly-count')) document.getElementById('table-weekly-count').innerText = weeklyOrders.length;

        // Doanh thu tháng (Từ đầu tháng dương lịch hiện tại)
        const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime();
        const monthlyOrders = validOrders.filter(o => o.id >= startOfMonth);
        const monthlyRevenue = monthlyOrders.reduce((sum, o) => sum + o.total, 0);
        if(monthlyRevenueEl) monthlyRevenueEl.innerText = formatPrice(monthlyRevenue) + ' đ';
        if(document.getElementById('table-monthly-rev')) document.getElementById('table-monthly-rev').innerText = formatPrice(monthlyRevenue) + ' đ';
        if(document.getElementById('table-monthly-count')) document.getElementById('table-monthly-count').innerText = monthlyOrders.length;

        if(document.getElementById('table-total-rev')) document.getElementById('table-total-rev').innerText = formatPrice(revenue) + ' đ';
        if(document.getElementById('table-total-count')) document.getElementById('table-total-count').innerText = validOrders.length;
        
        let soldFromOrders = orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0), 0);
        if(totalSoldEl) totalSoldEl.innerText = soldFromOrders;

        // Khởi tạo biểu đồ
        initDualRevenueCharts(validOrders);

        // Render new admin sections
        await renderUsersTable();
        await renderCategoriesTable();
    }
}

let weeklyChart = null;
let monthlyChart = null;

function initDualRevenueCharts(orders) {
    const weeklyCtx = document.getElementById('weeklyRevenueChart');
    const monthlyCtx = document.getElementById('monthlyRevenueChart');
    if (!weeklyCtx || !monthlyCtx) return;

    // 1. Dữ liệu 7 ngày gần nhất
    const last7DaysLabels = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        last7DaysLabels.push(d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }));
    }
    const weeklyData = last7DaysLabels.map(label => getRevenueByDate(orders, label));

    // 2. Dữ liệu 30 ngày gần nhất (nhóm theo 5 ngày 1 lần cho gọn)
    const last30DaysLabels = [];
    for (let i = 29; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        last30DaysLabels.push(d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }));
    }
    const monthlyData = last30DaysLabels.map(label => getRevenueByDate(orders, label));

    if (weeklyChart) weeklyChart.destroy();
    if (monthlyChart) monthlyChart.destroy();

    // Vẽ biểu đồ tuần (Line Chart)
    weeklyChart = new Chart(weeklyCtx, {
        type: 'line', 
        data: {
            labels: last7DaysLabels,
            datasets: [{ label: 'Doanh thu', data: weeklyData, borderColor: '#D4AF37', backgroundColor: 'rgba(212, 175, 55, 0.1)', fill: true, tension: 0.4 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    // Vẽ biểu đồ tháng (Bar Chart)
    monthlyChart = new Chart(monthlyCtx, {
        type: 'bar',
        data: {
            labels: last30DaysLabels,
            datasets: [{ label: 'Doanh thu', data: monthlyData, backgroundColor: '#0dcaf0' }]
        },
        options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            plugins: { legend: { display: false } },
            scales: { x: { ticks: { autoSkip: true, maxRotation: 45 } } }
        }
    });
}

function getRevenueByDate(orders, dateStr) {
    return orders.filter(o => {
        const orderDate = new Date(o.id).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
        return orderDate === dateStr;
    }).reduce((sum, o) => sum + o.total, 0);
}

async function updateOrderStatus(fireId, newStatus) {
    try {
        await db.collection('orders').doc(fireId).update({ status: newStatus });
        showToast("Đã cập nhật trạng thái đơn hàng");
        renderAdminDashboard();
    } catch (e) { alert("Lỗi: " + e.message); }
}

// --- ADMIN: ADD PRODUCT ---
function saveNewProduct() {
    const name = document.getElementById('new-product-name').value;
    const price = parseInt(document.getElementById('new-product-price').value);
    const image = document.getElementById('new-product-image').value;
    const type = document.getElementById('new-product-type').value;
    const brand = document.getElementById('new-product-brand').value;
    const stock = parseInt(document.getElementById('new-product-stock').value);
    const desc = document.getElementById('new-product-desc').value;

    if (!name || !price || !image) {
        alert("Vui lòng nhập các thông tin bắt buộc (Tên, Giá, Ảnh)");
        return;
    }

    let products = getProducts();
    // Tạo ID mới = Max ID hiện tại + 1
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

    const newProduct = {
        id: newId,
        name: name,
        price: price,
        sale_price: null, // Mặc định không giảm giá
        image: image,
        type: type,
        brand: brand,
        stock: stock,
        sold: 0,
        description: desc,
        isNew: true, // Mặc định là hàng mới
        gallery: [image] // Mặc định gallery có 1 ảnh chính
    };

    products.push(newProduct);
    saveProducts(products);
    
    // Ẩn modal và render lại
    const modalEl = document.getElementById('addProductModal');
    const modal = bootstrap.Modal.getInstance(modalEl);
    if (modal) modal.hide();

    showToast(`Đã thêm sản phẩm "${name}" thành công!`);
    renderAdminDashboard();
}

function updateProduct(productId) {
    let products = getProducts();
    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex !== -1) {
        const newPrice = document.getElementById(`price-${productId}`).value;
        const newSalePrice = document.getElementById(`sale_price-${productId}`).value;
        const discountPercent = document.getElementById(`discount-${productId}`).value; // Lấy % giảm
        const newSold = document.getElementById(`sold-${productId}`).value;
        const newStock = document.getElementById(`stock-${productId}`).value;

        products[productIndex].price = parseInt(newPrice, 10);
        products[productIndex].sale_price = newSalePrice ? parseInt(newSalePrice, 10) : null;
        // Tính lại giá Sale Price dựa trên % nhập vào
        products[productIndex].sale_price = discountPercent > 0 ? Math.round(products[productIndex].price * (1 - discountPercent / 100)) : null;
        
        products[productIndex].sold = parseInt(newSold, 10);
        products[productIndex].stock = parseInt(newStock, 10);

        saveProducts(products);
        alert(`Cập nhật sản phẩm #${productId} thành công!`);
        renderAdminDashboard(); 
    } else {
        alert(`Không tìm thấy sản phẩm #${productId}`);
    }
}

async function deleteOrder(fireId) {
    if (!confirm('Bạn có chắc chắn muốn xóa đơn hàng này không? Hành động này không thể hoàn tác.')) return;

    try {
        await db.collection('orders').doc(fireId).delete();
        showToast("Đã xóa đơn hàng");
        renderAdminDashboard();
    } catch (e) { alert("Lỗi xóa: " + e.message); }
}

// Kiểm tra và hiển thị Toast sau khi chuyển trang (ví dụ sau khi logout)
const showLogoutToast = localStorage.getItem('showLogoutToast');
if (showLogoutToast === 'true') {
    showToast("Đăng xuất thành công!");
    localStorage.removeItem('showLogoutToast');
}

async function renderMyOrders() {
    const container = document.getElementById('my-orders-container');
    if (!container) return;

    const currentUser = getCurrentUser();
    if (!currentUser) {
        container.innerHTML = '<p class="text-center">Vui lòng <a href="login.html">đăng nhập</a> để xem lịch sử đơn hàng.</p>';
        return;
    }

    const snapshot = await db.collection('orders').where('userEmail', '==', currentUser.email).get();
    const myOrders = [];
    snapshot.forEach(doc => myOrders.push(doc.data()));

    if (myOrders.length === 0) {
        container.innerHTML = '<p class="text-center">Bạn chưa có đơn hàng nào.</p>';
        return;
    }

    let html = '<div class="accordion" id="ordersAccordion">';
    myOrders.forEach((order, index) => {
        // Cập nhật phần hiển thị chi tiết sản phẩm với ảnh căn chỉnh đều
        const itemsSummary = order.items.map(i => `
            <div class="d-flex align-items-center mb-3 pb-2 border-bottom">
                <img src="${i.image}" alt="${i.name}" 
                     style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px; border: 1px solid #eee; margin-right: 15px;" 
                     onerror="this.onerror=null; this.src='img/logo.jpg'">
                <div class="flex-grow-1">
                    <div class="fw-bold text-dark">${i.name}</div>
                    <div class="text-muted small">
                        ${i.size ? `Size: ${i.size} | ` : ''} SL: x${i.quantity}
                    </div>
                </div>
                <div class="fw-bold text-danger">${formatPrice(i.price * i.quantity)} đ</div>
            </div>
        `).join('');

        const statusColor = {
            'Mới': 'primary',
            'Đang xác nhận': 'info',
            'Đang giao': 'warning',
            'Hoàn thành': 'success',
            'Hủy': 'danger'
        };
        const badgeColor = statusColor[order.status] || 'secondary';

        html += `
            <div class="accordion-item">
                <h2 class="accordion-header" id="heading${order.id}">
                    <button class="accordion-button ${index > 0 ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${order.id}" aria-expanded="${index === 0 ? 'true' : 'false'}" aria-controls="collapse${order.id}">
                        <div class="d-flex justify-content-between w-100 pe-3">
                            <span>Đơn hàng #${order.id}</span>
                            <span>${order.date}</span>
                            <span class="badge bg-${badgeColor}">${order.status}</span>
                        </div>
                    </button>
                </h2>
                <div id="collapse${order.id}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" aria-labelledby="heading${order.id}" data-bs-parent="#ordersAccordion">
                    <div class="accordion-body">
                        <strong>Khách hàng:</strong> ${order.customer.name} - ${order.customer.phone}<br>
                        <strong>Địa chỉ:</strong> ${order.customer.address}<br>
                        <strong>Sản phẩm đã đặt:</strong>
                        <div class="mt-2 bg-light p-2 rounded">${itemsSummary}</div>
                        <hr>
                        <strong>Tổng cộng: <span class="text-danger fw-bold">${formatPrice(order.total)} đ</span></strong>
                        ${order.status === 'Mới' ? `
                        <div class="mt-3 pt-3 border-top">
                            <button class="btn btn-sm btn-outline-dark me-2" onclick="updateMyOrder(${order.id})"><i class="fas fa-edit"></i> Cập nhật thông tin</button>
                            <button class="btn btn-sm btn-outline-danger" onclick="cancelMyOrder(${order.id})"><i class="fas fa-times"></i> Hủy đơn hàng</button>
                        </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    container.innerHTML = html;
}

function cancelMyOrder(orderId) {
    if (!confirm('Bạn có chắc chắn muốn hủy đơn hàng này không?')) return;

    let orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    const orderIndex = orders.findIndex(o => o.id === orderId);

    if (orderIndex !== -1) {
        if (orders[orderIndex].status !== 'Mới') {
            alert('Đơn hàng đã được xử lý hoặc đang vận chuyển, không thể hủy!');
            return;
        }
        
        orders[orderIndex].status = 'Hủy';
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        alert('Đã hủy đơn hàng thành công.');
        renderMyOrders();
    }
}

function updateMyOrder(orderId) {
    let orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    const order = orders.find(o => o.id === orderId);

    if (!order) return;
    if (order.status !== 'Mới') {
        alert('Chỉ có thể cập nhật thông tin khi đơn hàng ở trạng thái Mới.');
        return;
    }

    // Hiển thị Modal thay vì prompt
    const modalEl = document.getElementById('updateOrderModal');
    if (modalEl) {
        document.getElementById('update-order-id').value = orderId;
        document.getElementById('update-name').value = order.customer.name;
        document.getElementById('update-phone').value = order.customer.phone;
        document.getElementById('update-address').value = order.customer.address;
        
        const updateModal = new bootstrap.Modal(modalEl);
        updateModal.show();
    }
}

function saveOrderUpdate() {
    const orderId = parseInt(document.getElementById('update-order-id').value);
    const newName = document.getElementById('update-name').value;
    const newPhone = document.getElementById('update-phone').value;
    const newAddress = document.getElementById('update-address').value;

    if (newName && newPhone && newAddress) {
        let orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
        const orderIndex = orders.findIndex(o => o.id === orderId);

        if (orderIndex !== -1) {
            orders[orderIndex].customer.name = newName;
            orders[orderIndex].customer.phone = newPhone;
            orders[orderIndex].customer.address = newAddress;
            
            localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
            
            // Ẩn modal sau khi lưu
            const modalEl = document.getElementById('updateOrderModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            if(modal) modal.hide();

            alert('Cập nhật thông tin thành công!');
            renderMyOrders();
        }
    } else {
        alert('Vui lòng nhập đầy đủ thông tin.');
    }
}

// --- ADMIN: USERS MANAGEMENT ---
async function renderUsersTable() {
    const usersTableBody = document.getElementById('admin-users-table');
    if (!usersTableBody || !db) return;

    try {
        // Đợi Firebase Auth sẵn sàng nếu cần
        const currentAuthUser = auth.currentUser;
        const isMainAdmin = currentAuthUser && currentAuthUser.email === 'admin@gmail.com';
        const snapshot = await db.collection('users').get();
        if (snapshot.empty) {
            usersTableBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">Chưa có người dùng nào đăng ký.</td></tr>';
            return;
        }

        let html = '';
        snapshot.forEach(doc => {
            const user = doc.data();
            const uid = doc.id;
            // Không được tự sửa quyền của chính mình hoặc sửa quyền của Admin chính
            const isTargetMainAdmin = user.email === 'admin@gmail.com';
            const isSelf = currentAuthUser && uid === currentAuthUser.uid;

            // Chỉ Admin chính mới có quyền nhấn nút, và không được tự sửa chính mình
            const canManage = isMainAdmin && !isSelf && !isTargetMainAdmin;

            html += `
                <tr>
                    <td>${uid.substring(0, 6)}...</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>
                        <span class="badge bg-${user.role === 'admin' ? 'danger' : 'secondary'}">${user.role}</span>
                    </td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary me-2" onclick="openUserManagementModal('${uid}', '${user.name}', '${user.email}', '${user.role}')" ${!canManage ? 'disabled' : ''}>
                            <i class="fas fa-user-shield"></i> Quyền
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteUserAccount('${uid}')" ${!canManage ? 'disabled' : ''}>
                            <i class="fas fa-trash"></i> Xóa
                        </button>
                    </td>
                </tr>
            `;
        });
        usersTableBody.innerHTML = html;
    } catch (error) {
        console.error("Firebase Error:", error);
        if (error.code === 'permission-denied') {
            usersTableBody.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Lỗi: Bạn chưa cấu hình Rule "read" cho users trong Firebase Console.</td></tr>';
        } else {
            usersTableBody.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Lỗi kết nối database: ' + error.message + '</td></tr>';
        }
    }
}

function openUserManagementModal(uid, name, email, role) {
    const modalEl = document.getElementById('userManagementModal');
    if (!modalEl) return;

    document.getElementById('userManagementModalLabel').innerText = `Quản lý người dùng: ${name}`;
    document.getElementById('modal-user-name').innerText = name;
    document.getElementById('modal-user-email').innerText = email;
    document.getElementById('modal-user-role').value = role;

    const isMainAdmin = auth.currentUser && auth.currentUser.email === 'admin@gmail.com';

    const deleteBtn = document.getElementById('modal-delete-user-btn');
    deleteBtn.onclick = () => deleteUserAccount(uid);
    deleteBtn.disabled = !isMainAdmin || (uid === auth.currentUser.uid); 

    const saveBtn = document.getElementById('modal-save-user-btn');
    saveBtn.onclick = () => toggleAdminRole(uid, document.getElementById('modal-user-role').value);
    saveBtn.disabled = !isMainAdmin || (uid === auth.currentUser.uid);

    const modal = new bootstrap.Modal(modalEl);
    modal.show();
}

async function toggleAdminRole(uid, newRole) {
    const isMainAdmin = auth.currentUser && auth.currentUser.email === 'admin@gmail.com';
    if (!isMainAdmin) {
        alert('Chỉ Admin chính mới có quyền thực hiện hành động này.');
        return;
    }

    if (!confirm(`Bạn có chắc chắn muốn thay đổi vai trò của người dùng này thành "${newRole}"?`)) return;
    try {
        await db.collection('users').doc(uid).update({ role: newRole });
        alert('Cập nhật vai trò thành công!');
        renderUsersTable();
        const modal = bootstrap.Modal.getInstance(document.getElementById('userManagementModal'));
        if(modal) modal.hide();
    } catch (error) {
        console.error("Lỗi cập nhật vai trò:", error);
        alert('Không thể cập nhật vai trò: ' + error.message);
    }
}

async function deleteUserAccount(uid) {
    const isMainAdmin = auth.currentUser && auth.currentUser.email === 'admin@gmail.com';
    if (!isMainAdmin) {
        alert('Chỉ Admin chính mới có quyền thực hiện hành động này.');
        return;
    }

    if (!confirm('Bạn có chắc chắn muốn xóa tài khoản người dùng này? Hành động này không thể hoàn tác.')) return;
    try {
        // Note: Client-side deletion only removes Firestore record. Actual Firebase Auth user deletion requires Admin SDK.
        await db.collection('users').doc(uid).delete();
        alert('Đã xóa tài khoản người dùng thành công!');
        renderUsersTable();
        const modal = bootstrap.Modal.getInstance(document.getElementById('userManagementModal'));
        if(modal) modal.hide();
    } catch (error) {
        console.error("Lỗi xóa người dùng:", error);
        alert('Không thể xóa người dùng: ' + error.message);
    }
}

// --- ADMIN: CATEGORIES MANAGEMENT ---
async function renderCategoriesTable() {
    const categoriesListDiv = document.getElementById('admin-categories-list');
    if (!categoriesListDiv) return;
    
    // Thêm nút "Thêm danh mục" ở đầu section
    let html = `
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h5 class="fw-bold m-0">Quản lý các loại giày</h5>
            <button class="btn btn-dark btn-sm" onclick="promptAddCategory()">
                <i class="fas fa-plus me-1"></i> Thêm danh mục mới
            </div>
        </div>
    `;

    const products = getProducts();
    const categoryTypes = getCategoriesList();
    const groupedProducts = {}; 

    categoryTypes.forEach(type => groupedProducts[type] = []);
    products.forEach(p => {
        if (groupedProducts[p.type]) groupedProducts[p.type].push(p);
    });

    html += '<div class="accordion" id="categoriesAccordion">';
    categoryTypes.forEach((type, index) => {
        const categoryProducts = groupedProducts[type] || [];
        const categoryName = type.charAt(0).toUpperCase() + type.slice(1); // Capitalize first letter
        const categoryId = `category-${type}`;

        html += `
            <div class="accordion-item">
                <h2 class="accordion-header" id="heading${categoryId}">
                    <button class="accordion-button fw-bold ${index === 0 ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${categoryId}">
                        <i class="fas fa-folder-open me-2 text-gold"></i> ${categoryName} — <span class="ms-2 badge bg-dark">${categoryProducts.length} sản phẩm</span>
                    </button>
                </h2>
                <div id="collapse${categoryId}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" data-bs-parent="#categoriesAccordion">
                    <div class="accordion-body p-0">
                        <ul class="list-group list-group-flush">
                            ${categoryProducts.map(p => `
                                <li class="list-group-item d-flex justify-content-between align-items-center py-3">
                                    <div class="d-flex align-items-center">
                                        <img src="${p.image}" alt="${p.name}" class="admin-table-img me-3">
                                        <div>
                                            <div class="fw-bold">${p.name}</div>
                                            <small class="text-muted">Giá: ${formatPrice(p.sale_price || p.price)} đ</small>
                                        </div>
                                    </div>
                                    <div class="text-end">
                                        <div class="small">Tồn kho: <span class="badge ${p.stock < 5 ? 'bg-danger' : 'bg-success'}">${p.stock}</span></div>
                                        <div class="small">Đã bán: <strong>${p.sold}</strong></div>
                                    </div>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    });
    html += '</div>';
    categoriesListDiv.innerHTML = html;
}

function promptAddCategory() {
    const newCat = prompt("Nhập tên mã danh mục mới (viết liền, không dấu, ví dụ: scandal, bup-be):");
    if (newCat) {
        const cats = getCategoriesList();
        if (cats.includes(newCat.toLowerCase())) {
            alert("Danh mục này đã tồn tại!");
            return;
        }
        cats.push(newCat.toLowerCase());
        localStorage.setItem(CATEGORIES_KEY, JSON.stringify(cats));
        showToast("Đã thêm danh mục mới thành công!");
        renderCategoriesTable();
    }
}

// --- ADMIN: REVIEWS MANAGEMENT ---
async function renderAdminReviews() {
    const tableBody = document.getElementById('admin-reviews-table');
    if (!tableBody || !db) return;
    
    const snapshot = await db.collection('reviews').orderBy('timestamp', 'desc').get();
    let html = '';
    
    if (snapshot.empty) {
        tableBody.innerHTML = '<tr><td colspan="6" class="text-center">Chưa có đánh giá nào từ Firebase.</td></tr>';
        return;
    }

    snapshot.forEach(doc => {
        const rev = doc.data();
        const rid = doc.id;
        const product = getProducts().find(p => p.id === rev.productId);
        
        html += `
            <tr>
                <td><strong>${rev.userName}</strong></td>
                <td><small>${product ? product.name : 'SP #' + rev.productId}</small></td>
                <td><div class="text-truncate" style="max-width: 200px;">${rev.comment}</div></td>
                <td><span class="text-warning">${'★'.repeat(rev.rating)}</span></td>
                <td><span class="badge bg-${rev.adminReply ? 'success' : 'secondary'}">${rev.adminReply ? 'Đã phản hồi' : 'Chưa có'}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-dark" onclick="openReplyModal('${rid}', '${rev.comment.replace(/'/g, "\\'")}')">
                        <i class="fas fa-reply"></i> Phản hồi
                    </button>
                </td>
            </tr>
        `;
    });
    tableBody.innerHTML = html;
}

function openReplyModal(id, comment) {
    document.getElementById('modal-review-id').value = id;
    document.getElementById('modal-review-content').innerText = comment;
    document.getElementById('modal-reply-text').value = '';
    new bootstrap.Modal(document.getElementById('replyReviewModal')).show();
}

async function submitAdminReply() {
    const id = document.getElementById('modal-review-id').value;
    const replyText = document.getElementById('modal-reply-text').value;
    
    if (!replyText) {
        alert("Vui lòng nhập nội dung phản hồi!");
        return;
    }

    try {
        await db.collection('reviews').doc(id).update({ adminReply: replyText });
        showToast("Đã gửi phản hồi thành công!");
        const modal = bootstrap.Modal.getInstance(document.getElementById('replyReviewModal'));
        if (modal) modal.hide();
        renderAdminReviews();
    } catch (error) {
        console.error("Lỗi gửi phản hồi:", error);
        alert("Không thể gửi phản hồi: " + error.message);
    }
}

// --- CHATBOX AI FUNCTIONS ---
function toggleAIChat() {
    const win = document.getElementById('ai-chat-window');
    if (win) {
        win.classList.toggle('active');
    }
}

function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.style.display = 'none';
    });
    // Show the selected tab
    const selectedTab = document.getElementById('tab-' + tabName);
    if (selectedTab) {
        selectedTab.style.display = 'block';
        // Làm mới dữ liệu khi chuyển sang tab cụ thể
        if (tabName === 'users') renderUsersTable();
        if (tabName === 'categories') renderCategoriesTable();
        if (tabName === 'reviews') renderAdminReviews();
        if (tabName === 'products') renderAdminDashboard();
    }
    // Update active class in sidebar
    document.querySelectorAll('.sidebar .nav-link').forEach(link => link.classList.remove('active'));
    document.querySelector(`.sidebar .nav-link[onclick="showTab('${tabName}')"]`).classList.add('active');
}

async function sendChatMessage(presetMsg = null) {
    const input = document.getElementById('chat-input');
    const container = document.getElementById('chat-messages');
    
    // Lấy tin nhắn: ưu tiên presetMsg từ nút gợi ý, nếu không thì lấy từ input
    const userMsg = presetMsg ? presetMsg : (input ? input.value.trim() : '');
    if (!userMsg) return;

    // Hiển thị tin nhắn người dùng
    container.innerHTML += `
        <div class="msg-row user-row">
            <div class="chat-bubble bubble-user">${userMsg}</div>
        </div>
    `;
    
    if (input) input.value = '';
    container.scrollTop = container.scrollHeight;

    // Hiển thị trạng thái đang soạn tin
    const typingId = 'typing-' + Date.now();
    container.innerHTML += `
        <div class="msg-row ai-row" id="${typingId}">
            <div class="chat-bubble bubble-ai"><i class="fas fa-ellipsis-h fa-beat"></i> Shop đang trả lời...</div>
        </div>
    `;
    container.scrollTop = container.scrollHeight;

    // Xử lý logic phản hồi AI
    setTimeout(() => {
        const typingEl = document.getElementById(typingId);
        if (typingEl) typingEl.remove();

        const lowerMsg = userMsg.toLowerCase();
        let aiReply = "Dạ, cảm ơn bạn đã quan tâm! Bạn có cần mình tư vấn cụ thể về mẫu mã nào không ạ?";

        if (lowerMsg.includes("giá") || lowerMsg.includes("bao nhiêu") || lowerMsg.includes("tiền")) {
            aiReply = "Dạ, các sản phẩm sneaker bên mình có giá từ 350k - 5 triệu, còn các dòng cao cấp có thể lên đến hơn 20 triệu ạ. Bạn đang quan tâm mẫu nào ạ?";
        } else if (lowerMsg.includes("size") || lowerMsg.includes("cỡ")) {
            aiReply = "Bên mình có đủ size từ 36 đến 44. Bạn có thể xem bảng quy đổi size ở cuối trang (Footer) hoặc nhắn chiều dài chân để mình tư vấn nhé!";
        } else if (lowerMsg.includes("ship") || lowerMsg.includes("giao hàng") || lowerMsg.includes("bao lâu")) {
            aiReply = "Shop ship COD toàn quốc đồng giá 30k, đơn trên 2 triệu sẽ được miễn phí ship ạ. Thời gian giao hàng khoảng 2-4 ngày.";
        } else if (lowerMsg.includes("địa chỉ") || lowerMsg.includes("ở đâu") || lowerMsg.includes("shop")) {
            aiReply = "Cửa hàng chính của Luxury Shoes nằm tại Hải Phòng ạ. Bạn cũng có thể đặt hàng trực tuyến ngay tại đây, rất nhanh chóng và an toàn.";
        } else if (lowerMsg.includes("đổi trả") || lowerMsg.includes("hoàn tiền")) {
            aiReply = "Shop hỗ trợ đổi trả miễn phí trong vòng 7 ngày nếu sản phẩm có lỗi từ nhà sản xuất hoặc nhầm size ạ.";
        } else if (lowerMsg.includes("nike") || lowerMsg.includes("adidas") || lowerMsg.includes("jordan")) {
            aiReply = "Dạ đó đều là những thương hiệu hàng đầu tại shop. Bạn hãy chọn mục 'Sản Phẩm' để xem những phối màu mới nhất vừa về kho nhé!";
        }
        
        container.innerHTML += `
            <div class="msg-row ai-row">
                <div class="chat-bubble bubble-ai">${aiReply}</div>
            </div>
        `;
        container.scrollTop = container.scrollHeight;
    }, 1200);
}

function handleQuickReply(msg) {
    sendChatMessage(msg);
}

// Hỗ trợ nhấn Enter để gửi tin nhắn
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && document.activeElement.id === 'chat-input') sendChatMessage();
});

// Xử lý click vào biểu tượng kính lúp để thực hiện tìm kiếm
document.addEventListener('click', function(e) {
    // Kiểm tra nếu click vào icon search
    if (e.target.classList.contains('fa-search')) {
        const form = e.target.closest('form');
        if (form) {
            form.submit();
        } else {
            // Trường hợp đặc biệt trong trang danh sách sản phẩm (Sidebar filter)
            // Nếu không nằm trong form, thử kích hoạt nút "ÁP DỤNG"
            const filterBtn = document.getElementById('btn-filter');
            if (filterBtn) {
                filterBtn.click();
            }
        }
    }
});

// --- LOGIC CHO FLASH SALE ---
function startFlashSaleTimer() {
    let totalSeconds = 3 * 3600; // 03:00:00
    
    const hBox = document.getElementById('h-box');
    const mBox = document.getElementById('m-box');
    const sBox = document.getElementById('s-box');
    
    if (!hBox) return;

    const interval = setInterval(() => {
        if (totalSeconds <= 0) {
            clearInterval(interval);
            return;
        }
        totalSeconds--;
        
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        
        hBox.innerText = String(h).padStart(2, '0');
        mBox.innerText = String(m).padStart(2, '0');
        sBox.innerText = String(s).padStart(2, '0');
    }, 1000);
}

function renderFlashSale(products) {
    const container = document.getElementById('flash-sale-products');
    if (!container) return;

    // Lấy 5 sản phẩm có giá sale thấp nhất
    const flashItems = products
        .filter(p => p.sale_price && p.sale_price < p.price)
        .sort((a, b) => a.sale_price - b.sale_price)
        .slice(0, 5);

    container.innerHTML = flashItems.map(p => {
        const discount = Math.round(((p.price - p.sale_price) / p.price) * 100);
        // Giả lập tỷ lệ thanh tiến trình dựa trên số lượng đã bán (tối thiểu 70% để nhìn cho hấp dẫn)
        const soldPercent = Math.max(70, Math.min(95, Math.round((p.sold / (p.sold + 20)) * 100)));

        return `
        <div class="col">
            <div class="card h-100 border-0 shadow-sm position-relative" style="transition: transform 0.3s;">
                <span class="discount-badge">-${discount}%</span>
                <a href="product-detail.html?id=${p.id}">
                    <img src="${p.image}" class="card-img-top p-2" alt="${p.name}" style="height: 160px; object-fit: contain;" onerror="this.src='img/logo.jpg'">
                </a>
                <div class="card-body p-2 text-center">
                        <h6 class="card-title text-truncate mb-1" title="${p.name}">${p.name}</h6>
                    <div class="d-flex flex-column align-items-center mb-2">
                        <span class="text-danger fw-bold">${formatPrice(p.sale_price)} đ</span>
                        <span class="text-muted text-decoration-line-through small" style="font-size: 0.75rem;">${formatPrice(p.price)} đ</span>
                    </div>
                    <div class="flash-sale-progress mb-2">
                        <div class="progress-bar-inner" style="width: ${soldPercent}%"></div>
                        <span class="progress-text">ĐÃ BÁN ${p.sold > 1000 ? (p.sold/1000).toFixed(1) + 'K' : p.sold}</span>
                    </div>
                    <button class="btn btn-dark btn-sm w-100 py-1" style="font-size: 0.7rem;" onclick="buyNow(${p.id})">MUA NGAY</button>
                </div>
            </div>
        </div>
    `}).join('');
}