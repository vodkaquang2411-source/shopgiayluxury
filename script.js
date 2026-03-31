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

function saveOrder(customerInfo, paymentMethod, note) {
    const cart = getCart();
    // Chỉ lấy sản phẩm được chọn
    const selectedItems = cart.filter(item => item.selected);
    const remainingItems = cart.filter(item => !item.selected);

    if (selectedItems.length === 0) return;

    const orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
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
        userEmail: currentUser ? currentUser.email : null // Link order to user
    };
    orders.unshift(newOrder); // Thêm vào đầu danh sách
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    
    // Lưu lại các sản phẩm CHƯA chọn vào giỏ hàng (thay vì xóa hết)
    saveCart(remainingItems);
    updateCartCount();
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
        let badgeHtml = '';
        
        if (product.sale_price && product.sale_price < product.price) {
            const discountPercent = Math.round(((product.price - product.sale_price) / product.price) * 100);
            badgeHtml = `<div class="position-absolute top-0 end-0 m-2 badge bg-danger text-white rounded-pill">-${discountPercent}%</div>`;
            priceHtml = `
                <p class="card-text mb-1">
                    <span class="text-danger fw-bold">${formatPrice(product.sale_price)} VND</span>
                    <span class="text-muted text-decoration-line-through ms-2 small">${formatPrice(product.price)} VND</span>
                </p>
            `;
        } else {
            priceHtml = `<p class="card-text text-danger fw-bold mb-1">${formatPrice(product.price)} VND</p>`;
        }

        const productCard = `
            <div class="col-6 col-md-6 col-lg-3 mb-4 fade-in-scroll"> <!-- Grid 4 cột -->
                <div class="card h-100 position-relative">
                    ${badgeHtml}
                    <a href="product-detail.html?id=${product.id}">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}" onerror="this.onerror=null; this.src='img/logo.jpg'">
                    </a>
                    <div class="card-body d-flex flex-column">
                        <a href="product-detail.html?id=${product.id}" class="text-decoration-none"><h5 class="card-title">${product.name}</h5></a>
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

                <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}, document.getElementById('size-select').value)">🛒 Mua Ngay</button>
                <a href="products.html" class="btn btn-outline-secondary btn-lg ms-2">Tiếp tục xem</a>
            </div>
        </div>
    `;

    
    renderRelatedProducts(product);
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
        <table class="table align-middle">
            <thead>
                <tr>
                    <th style="width: 40px;"><input type="checkbox" class="form-check-input" id="select-all" onchange="toggleAllCartItems(this.checked)" ${cart.every(i => i.selected) ? 'checked' : ''}></th>
                    <th>Sản phẩm</th>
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
                        <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: contain; object-position: center; border-radius: 5px; margin-right: 15px;" onerror="this.onerror=null; this.src='img/logo.jpg'">
                        <span>${item.name}</span>
                        ${item.size ? `
                            <select class="form-select form-select-sm d-inline-block w-auto ms-2 border-secondary" 
                                    style="min-width: 80px; padding-top: 2px; padding-bottom: 2px; height: 30px;"
                                    onchange="updateCartItemSize(${index}, this.value)">
                                ${[38,39,40,41,42,43].map(s => `
                                    <option value="${s}" ${item.size == s ? 'selected' : ''}>Size ${s}</option>
                                `).join('')}
                            </select>
                        ` : ''}
                    </div>
                </td>
                <td>${formatPrice(item.price)} VND</td>
                <td class="text-center">
                    <div class="input-group justify-content-center">
                        <button class="btn btn-outline-secondary btn-sm" type="button" onclick="changeQuantity(${index}, -1)">-</button>
                        <input type="text" class="form-control form-control-sm text-center" value="${item.quantity}" readonly style="max-width: 40px;">
                        <button class="btn btn-outline-secondary btn-sm" type="button" onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                </td>
                <td class="fw-bold">${formatPrice(subtotal)} VND</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="removeFromCart(${index})">Xóa</button>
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

function renderAdminDashboard() {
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
                    <td><img src="${p.image}" style="width: 40px;"> ${p.name}</td>
                    <td><input type="number" class="form-control form-control-sm" id="price-${p.id}" value="${p.price}"></td>
                    <td><input type="number" class="form-control form-control-sm" id="sale_price-${p.id}" value="${p.sale_price || ''}" placeholder="Chưa giảm"></td>
                    <td><input type="number" class="form-control form-control-sm" id="discount-${p.id}" value="${currentDiscount}" min="0" max="99" placeholder="%"></td>
                    <td><input type="number" class="form-control form-control-sm" id="sold-${p.id}" value="${p.sold}"></td>
                    <td>
                        <input type="number" class="form-control form-control-sm" id="stock-${p.id}" value="${p.stock}">
                    </td>
                    <td><button class="btn btn-sm btn-primary" onclick="updateProduct(${p.id})">Lưu</button></td>
                </tr>
            `;
        });
        productTable.innerHTML = html;
    }

    // 2. Render Orders
    if (orderTable) {
        const orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
        if (orders.length === 0) {
            orderTable.innerHTML = '<tr><td colspan="6" class="text-center">Chưa có đơn hàng nào.</td></tr>';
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
                            <select class="form-select form-select-sm" onchange="updateOrderStatus(${order.id}, this.value)" style="min-width: 130px; border-color: #D4AF37;">
                                <option value="Mới" ${order.status === 'Mới' ? 'selected' : ''}>Mới</option>
                                <option value="Đang xác nhận" ${order.status === 'Đang xác nhận' ? 'selected' : ''}>Đang xác nhận</option>
                                <option value="Đang giao" ${order.status === 'Đang giao' ? 'selected' : ''}>Đang giao</option>
                                <option value="Hoàn thành" ${order.status === 'Hoàn thành' ? 'selected' : ''}>Hoàn thành</option>
                                <option value="Hủy" ${order.status === 'Hủy' ? 'selected' : ''}>Hủy</option>
                            </select>
                        </td>
                        <td>
                            <button class="btn btn-sm ${deleteBtnClass}" onclick="deleteOrder(${order.id})" ${deleteDisabled}><i class="fas fa-trash"></i></button>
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
    const totalSoldEl = document.getElementById('total-sold-products');
    
    if(totalOrdersEl) {
        const orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
        totalOrdersEl.innerText = orders.length;
        
        
        const validOrders = orders.filter(o => o.status !== 'Hủy');
        const revenue = validOrders.reduce((sum, o) => sum + o.total, 0);
        if(totalRevenueEl) totalRevenueEl.innerText = formatPrice(revenue) + ' đ';

        
        let soldFromOrders = orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0), 0);
        if(totalSoldEl) totalSoldEl.innerText = soldFromOrders;
    }
}

function updateOrderStatus(orderId, newStatus) {
    const orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        renderAdminDashboard(); 
    }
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

function deleteOrder(orderId) {
    if (!confirm('Bạn có chắc chắn muốn xóa đơn hàng này không? Hành động này không thể hoàn tác.')) return;

    let orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    const orderIndex = orders.findIndex(o => o.id === orderId);

    if (orderIndex !== -1) {
        if (orders[orderIndex].status !== 'Hủy') {
            alert('Chỉ được xóa đơn hàng đã Hủy!');
            return;
        }
        
        orders.splice(orderIndex, 1);
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        renderAdminDashboard();
        alert('Đã xóa đơn hàng thành công.');
    }
}

// Kiểm tra và hiển thị Toast sau khi chuyển trang (ví dụ sau khi logout)
const showLogoutToast = localStorage.getItem('showLogoutToast');
if (showLogoutToast === 'true') {
    showToast("Đăng xuất thành công!");
    localStorage.removeItem('showLogoutToast');
}

function renderMyOrders() {
    const container = document.getElementById('my-orders-container');
    if (!container) return;

    const currentUser = getCurrentUser();
    if (!currentUser) {
        container.innerHTML = '<p class="text-center">Vui lòng <a href="login.html">đăng nhập</a> để xem lịch sử đơn hàng.</p>';
        return;
    }

    const allOrders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    const myOrders = allOrders.filter(order => order.userEmail === currentUser.email);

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