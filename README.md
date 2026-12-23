# Vườn Thú Tụ Hội

Game web 3D cho 1–6 người. Corgi, mèo cam, thỏ trắng, gấu trúc, vịt vàng và cáo đỏ cùng dạo vườn, trò chuyện, câu cá và chơi bốn bàn. Nhân vật đi hai chân và mặc trang phục riêng.

## Kế hoạch thiết kế của đợt cập nhật

| Phần | Thiết kế và mục tiêu kiểm tra |
| --- | --- |
| Vào vườn | Chọn một trong sáu thú và thấy ngay dáng đứng của nhân vật. Trên điện thoại, xoay ngang để cần di chuyển và nút tương tác nằm ở hai phía. |
| Chơi tại bàn | Giữ sân khấu bên cạnh bảng điều khiển. Tên ghế đang rút hoặc đánh có dấu chỉ lượt. Vé Lô tô chuyển bằng năm thẻ. Bầu cua hiển thị tiền riêng, tổng từng cửa và thời gian còn lại. |
| Kiếm và dùng xu | Hồ → cầm trên tay hoặc bỏ vào xô → quầy → ví. Phòng thay đồ có gương thử, giá và trạng thái sở hữu. Máy chủ quản lý phí, cược và tiền bán. |

## Bản 3D

Game vẽ bằng WebGL 2 qua Three.js. Máy không có WebGL 2 hoặc không tải được phần 3D sẽ tự dùng bản vẽ 2D cũ. Có thể mở bản 2D bằng cách thêm `?2d=1` vào địa chỉ, trước dấu `#`. Game chỉ vẽ những gì camera nhìn thấy, cây ở xa dùng mẫu đơn giản. Khi khung hình vẫn chậm, `src3d/pacer.mjs` tự giảm dần độ phân giải, độ chi tiết nhân vật rồi tắt bóng đổ, và thử nâng lại khi máy rảnh. Mức cuối cùng được nhớ trên thiết bị (`vuon/quality` trong localStorage) để lần sau vào không bị chậm lúc đầu. Shader và mô hình được nạp sẵn lúc mở game để không khựng khi tới vùng mới.

Người chơi chỉ cần `npm ci` và `npm start`, vì hai tệp 3D đã dựng sẵn nằm trong `public`:

| Tệp | Tạo từ | Lệnh dựng lại sau khi sửa |
| --- | --- | --- |
| `public/models.bin` | `art3d/` (hình dáng, màu lông, biểu cảm, đồ vật) | `npm run models` |
| `public/game3d.js` | `src3d/` (khu vườn, bàn chơi, hoạt ảnh, camera) | `npm run build` |

`public/motion.mjs` làm mượt di chuyển: nhân vật của mình phản hồi ngay rồi khớp dần với máy chủ, người khác được vẽ trễ khoảng 0,08–0,28 giây (tùy độ chập chờn của mạng) để không bị giật. Máy chủ gửi vị trí 20 lần mỗi giây, nén bằng permessage-deflate nên mỗi người chỉ tốn khoảng 1 KB/giây. Đường truyền chậm thì bỏ vị trí cũ, chỉ gửi vị trí mới nhất. Cần điều khiển trên điện thoại đi được mọi hướng, kéo nhẹ thì đi chậm.

## Khu đất, nông trại và khám phá

- **Khu đất** rộng khoảng 27 lần vườn cũ. Bốn cổng rào dẫn ra Rừng Thông (bắc), Rừng Trúc và Đồng Voi (đông), Nông trại (nam), Rừng Phong, Hồ lớn và Rừng Nấm (tây). Hồ lớn cũng câu cá được.
- **Bản đồ nhỏ** ở góc phải cho biết hướng đi, bạn bè và các nơi gần đó. Chạm vào (hoặc nhấn M) để mở bản đồ lớn, chạm một nơi để tự đi tới. Bạn bè hiện bằng mặt con thú trong vòng xanh, mũi nhọn chỉ hướng họ đang đi. Bạn ở ngoài khung bản đồ nhỏ thì nằm ở mép, mũi nhọn chỉ đường tới họ. Trong bản đồ lớn, mục **Bạn đang chơi** ghi mỗi người đang ở đâu, cách bao xa. Chạm tên hoặc chạm hình để tự đi tới, bạn ấy đi chỗ khác thì vẫn bám theo.
- **Nông trại:** mỗi người có 6 luống riêng, mua thêm được 3 luống, vòi tưới tự động và bù nhìn. Có 16 loại cây, gồm hai loại leo giàn hái được ba lần và hai loại cây ăn quả hái mãi. Thỉnh thoảng cây ra quả khổng lồ, bán được gấp ba. Bảng **Đơn hàng** có ba đơn mỗi ngày, trả hơn giá quầy. Gieo hạt, tưới khi thấy 💧, bắt sâu khi thấy 🐛, bón phân (nhặt 💩 hoặc mua 2 xu) để được gấp đôi quả, thu hoạch rồi mang 🧺 đến quầy bán. Cây chỉ lớn khi đất còn ướt. Bạn bè có thể tưới và bắt sâu giúp nhau, chỉ chủ luống được gieo và thu hoạch. Luống được lưu trong hồ sơ.
- **Rừng:** 9 loài thú hoang (21 con). Vuốt ve để ghi vào Sổ khám phá, cho ăn món chúng thích để nhận quà. Nhặt quả thông, măng, nấm, lá phong, lông vũ và pha lê để bán. Lần đầu tới một vùng được 3 xu, làm quen một loài được 4 xu.
- **Khu vui chơi** nằm phía đông, sau Rừng Trúc và Đồng Voi. **Bãi biển** nằm phía nam, dưới Nông trại, có cầu gỗ và một đảo nhỏ. Xuống nước thì nhân vật bơi, chậm hơn đi bộ.
- **Xe đạp:** mua ở quầy hàng trong vườn nhà (mở Cửa hàng → 🚲 Xe đạp), dùng mãi và nhanh gấp 1,8 lần đi bộ. Bấm **Lên xe** hoặc phím B. Muốn chở bạn, chạy lại gần, bấm vào bạn rồi chọn **Mời lên xe**. Bạn đó bấm đồng ý mới lên và xuống lúc nào cũng được. Xe tự cất khi xuống nước hoặc ngồi vào bàn.
- **Trên điện thoại:** đặt ngón cái ở bất cứ đâu trên nửa trái màn hình rồi kéo để đi. Cần điều khiển tự chạy tới dưới ngón tay.
- **Âm thanh:** nhạc riêng cho từng vùng và bàn chơi, tạo ngay trong trình duyệt từ `public/sound.mjs`, không cần tệp nhạc. Bật tắt bằng nút 🔊 hoặc chọn riêng nhạc và hiệu ứng trong ⚙ → Trong vườn.

Giá hạt, giá bán và thời gian lớn nằm ở đầu `public/farm.mjs`. Vị trí rừng, đường mòn, luống, khu vui chơi và bờ biển nằm trong `public/world.mjs`. Giá xe đạp nằm trong `public/bikes.mjs`.

### Khu vui chơi

Lại gần một trò rồi bấm nút hiện ra. Máy chủ tính điểm và trả thưởng.

- **Tàu siêu tốc** (2 xu): sáu chỗ, chạy khi đủ người hoặc sau 9 giây. Đổi được giữa góc nhìn từ ngoài và từ ghế ngồi.
- **Bắn cung** (2 xu, thưởng 0–8 xu): năm mũi tên. Kéo để ngắm, thả để bắn. Gió làm tên lệch, mũi sau lệch nhiều hơn mũi trước.
- **Đua xe đạp** (miễn phí): hai vòng, nhặt ⚡ để tăng tốc, tránh bùn. Có từ hai người thì người về nhất được 5 xu, mỗi hồ sơ 5 phút một lần.

- **Vòng quay** (1 xu): sáu chỗ, quay một vòng khoảng 45 giây, nhìn được cả bản đồ.
- **Xe điện đụng** (2 xu, thắng được 4 xu): lái bằng cần điều khiển hoặc phím mũi tên, lao vào xe khác để tính điểm trong 60 giây. Thiếu người thì có xe máy lái cho đủ 4 xe.
- **Ném vòng** (2 xu): năm vòng, trúng từ ba cổ chai được một thú bông đội đầu ngẫu nhiên chưa có. Đủ bộ rồi thì nhận 3 xu. Thú bông không bán ở cửa hàng.

Bản 2D dự phòng chỉ có đua xe đạp. Giá vé, điểm và đường ray nằm trong `public/park.mjs`, luật chơi nằm trong `fun.mjs` và `stalls.mjs`.

### Săn thú

- Mua cung (25 xu) và mũi tên (1 xu một mũi) ở **Chòi thợ săn**, ngay cổng Rừng Thông.
- Vào một khu rừng, bấm "Cầm cung" (phím F). Nút **Cất cung** kèm số mũi tên nằm ở góc trái phía trên, không che con thú và không vướng tay ngắm. Trên điện thoại, kéo ở nửa phải màn hình về phía con thú rồi thả tay. Trên máy tính, giữ chuột vào con thú rồi thả.
- Trúng mà chưa đủ số mũi thì con thú chạy đi. Đủ số mũi thì nó biến mất trong làn khói và để lại thịt. Người bắn mũi cuối được nhặt trước 10 giây.
- Con vừa được cho ăn thì 30 giây sau mới bắn được. Mỗi loài luôn còn ít nhất một con, trừ gấu nâu vì cả rừng chỉ có một con. Tên bắn vào những con này được trả lại.

Số mũi tên và thời gian thú quay lại nằm trong `public/hunt.mjs`, giá thịt nằm trong `public/farm.mjs`, luật săn nằm trong `hunting.mjs`.

### Bãi biển

- Xuống nước là bơi. Đồ mới ở cửa hàng: phao vịt, ván lướt sóng, quần bơi, mũ rơm, kính râm.
- Nhặt vỏ sò và sao biển trên cát, bán ở quầy như đồ rừng (2 và 3 xu).
- Câu cá biển ở mép nước, trên cầu gỗ hoặc trên thuyền: cá nục, cá thu, mực, cá ngựa.
- **Thuyền** nằm ở cuối cầu gỗ và quanh đảo, chở thêm được một bạn. Gần bờ thì bấm "Xuống thuyền" để lên bờ.
- **Bóng chuyền**: đứng vào vòng đỏ nơi bóng rơi để đánh trả. **Lâu đài cát**: đắp năm lần là xong, cả nhóm đắp chung được, sau 5 phút sóng cuốn đi. Hai trò này không có xu.

Sân bóng, bến thuyền và lâu đài nằm trong `public/beach.mjs`, luật chơi nằm trong `beachside.mjs`.

### Lặn biển

- Bơi hoặc chèo thuyền ra biển rồi bấm **Lặn xuống**. Dưới đó có Rạn san hô, Rừng tảo bẹ và Xác tàu đắm. Kéo cần để bơi, bấm **Nổi lên** để về mặt nước.
- Thanh dưỡng khí trên màn hình giảm dần: 30 giây khi lặn không, 120 giây khi đeo bình. Bơi vào cột bong bóng để lấy lại hơi. Hết hơi thì nổi lên, không mất đồ.
- Nhặt san hô, ngọc trai, đồng tiền cổ. Tránh sứa. Rương ở Xác tàu đắm cần hai người kéo, 12 xu một người, 10 phút một lần.
- Vuốt ve rùa biển, cá heo và các con khác để ghi vào Sổ khám phá. Cá voi xanh ghé qua theo giờ.

Vị trí, dưỡng khí và sinh vật nằm trong `public/deep.mjs`, luật nằm trong `sea.mjs`.

### Leo núi

- **Cổng núi** ở phía bắc, sau Rừng Thông. Trại chân núi bán giày bám đá (20 xu) và dây leo (30 xu), mua một lần dùng mãi.
- Mỗi tầng có hai đường: đường mòn dài, dễ đi, và vách đá ngắn hơn nhiều. Trên vách, thanh sức bám giảm khi bám đá trơn, gần như không giảm khi bám mấu màu, hồi lại trên gờ đá. Hết sức thì trượt xuống gờ gần nhất.
- Ai có dây leo thì đứng ở mép vách bấm **Thả dây xuống**. Bạn bè bám dây leo nhanh và không trượt trong 90 giây.
- Dọc đường có suối nước nóng (3 phút sau đó leo đỡ mỏi), hang pha lê, dê núi và báo tuyết. Trên đỉnh có cột cờ (lần đầu 20 xu và một chiếc mũ), bảng leo nhanh nhất phòng và ống nhòm nhìn cả khu đất.
- Xuống núi bằng xe trượt tuyết về trại hoặc dù lượn về làng.

Bản đồ vách, mấu bám và đường trượt nằm trong `public/peak.mjs`, luật nằm trong `mountain.mjs`. Bản 2D dự phòng không có lặn biển và leo núi.

### Giới hạn để game không lag

`npm run measure` dựng từng khu với sáu nhân vật mặc đủ đồ (tám khu có thêm sáu bé) rồi in số lượt vẽ và số tam giác. `test/smooth.test.mjs` báo lỗi nếu có khu vượt 170 lượt vẽ hoặc 360 nghìn tam giác, hoặc nếu lần tải đầu quá nặng. Các giới hạn nằm trong `scripts/areas.mjs`.

Muốn đo trên máy thật: ⚙ → Trong vườn → Độ mượt, chơi một lúc rồi bấm **Chép số đo**.

### Cân bằng xu

`npm run economy` cho một người chơi giả lập chơi từng hoạt động bằng luật thật của máy chủ và in ra số xu mỗi 10 phút. `test/balance.test.mjs` giữ cho săn thú, khu vui chơi, lặn biển và leo núi không kiếm nhanh hơn trồng cây có bón phân. Đổi giá xong thì chạy lại lệnh này.

## Chạy trên Mac

Mở Terminal từ thư mục dự án rồi chạy:

```sh
cd "$HOME/Documents/MyProject/online game/game"
npm ci
npm start
```

Nếu tải gói ZIP, giải nén và chạy hai lệnh npm bên trong thư mục `game` đã giải nén. Cần Node.js 20 trở lên. Nếu đã chạy `npm ci` cho phiên bản hiện tại, chỉ cần chạy `npm start` ở các lần sau. Mở [http://127.0.0.1:3000](http://127.0.0.1:3000), đặt biệt danh, chọn nhân vật và tạo phòng. Nút **Mời bạn** lấy link mở phòng từ cùng địa chỉ đã dùng để vào game. Có thể thử nhiều người trên một máy bằng cách mở link ở các hồ sơ trình duyệt độc lập.

- Máy tính dùng WASD hoặc phím mũi tên. Chọn **Đến bàn** trong danh sách để tự đi tới ghế. Khi tự đi, dùng cần hoặc phím hướng để hủy hành trình. Đến gần bàn, nhấn E hoặc chọn **Vào bàn**.
- Điện thoại chơi ngang, dùng cần điều khiển góc dưới bên trái. Nút **Phòng & chat** mở danh sách bàn và tin nhắn. Đến gần bàn sẽ hiện nút vào bàn.
- Lô tô có 6 ghế và tối đa 5 bot. Xì dách có 3 ghế và tối đa 2 bot. Tiến lên có 6 ghế, tối đa 5 bot hoặc 4 người thật. Ở cả bốn bàn, người thật ngồi đầu tiên đang online là chủ bàn. Chủ bấm **Bắt đầu** hoặc **Chơi ván mới**. Ba bàn Lô tô, Xì dách và Tiến lên tự thêm một bot nếu chỉ có một người. Khách thiếu xu cho ván mới trở về vườn. Chủ thiếu xu sẽ được báo số xu cần có. Bot chỉ chiếm ghế ở bàn. Khi Tiến lên đủ 6 ghế hoặc đủ 4 người thật, khách chờ tới khi có ghế trống. Ở Lô tô và Xì dách, khách có thể thay bot giữa hai ván.
- Dùng nút **Rời bàn** hoặc phím Esc để quay lại vườn. **Rời phòng** trả chỗ ngay để bạn khác vào. Khi mất mạng hoặc tải lại trang, game giữ chỗ tối đa 60 giây để bạn trở lại trong chính tab đó.
- Tin nhắn mới hiện trên đầu người gửi trong vài giây. Trong khung trò chuyện, tin của bạn ở bên phải và tin của người khác ở bên trái.
- Đến bờ hồ, chạm **Câu cá**, chạm hồ hoặc nhấn E. Hồ có tám loại cá (40% tổng cộng) và ba món đồ (60% tổng cộng): chiếc dép 25%, chiếc ủng 20% và cây chà bồn cầu 15%. Di chuyển sẽ thu cần. Chọn **Mang đến quầy** để tự đi bán hoặc **Bỏ vào xô** để câu tiếp. Chọn **Xách xô** rồi mang đến quầy để bán cả xô. Mỗi đồ vật bán được 0 xu và chủ quầy ném trả.
- Vào bàn để mở màn hình riêng với các nhân vật và bot ngồi quanh bàn. Bấm một người cùng bàn để tương tác ngay giữa ván. Nút **Cảm xúc** hiện cảm xúc trên đầu nhân vật.
- Bấm hoặc chạm một bạn thú để mở ba hành động: **Chọi cứt**, **Thả hoa**, **Chọi dép lào**. Mỗi hành động có hiệu ứng riêng trên nhân vật nhận.
- Khi lại gần người chơi ngoài vườn, bấm nhân vật để dùng **Ôm** hoặc **Đánh**. Ôm làm hai nhân vật xoay cùng nhau và hiện trái tim. Đánh dùng gậy hoạt hình gõ ba lần, người kia giật mình theo từng nhịp.
- Chọn **Nói trực tiếp** để vào chat giọng nói WebRTC với những người đã bật mic trong cùng phòng. Cần quyền mic và trang HTTPS hoặc localhost. Bấm **Tắt mic** để rời kênh. Nếu trình duyệt chặn phát âm thanh tự động, chạm **Bật loa**.
- Đi đến cửa **Nhà tình yêu**, bấm nút hoặc nhấn E. Khi hai người cùng vào, nhà hiện trái tim trong 3 giây rồi cả hai bước ra cùng một bé con. Bé có tên riêng, giống người vào trước trong lượt đó và không bao giờ lớn. Mỗi cặp có tối đa 10 bé; khi đã đủ, hai người vẫn có thể vào nhà. Xem mục **Các bé** bên dưới.
- Nút **Đi ỉa** (góc phải trên máy tính, góc trái phía trên ở điện thoại) tạo hoạt ảnh tại chỗ. Đống phân xuất hiện sau hoạt ảnh và tồn tại 15 giây.
- Hồ sơ mới nhận **15 xu Meo Meo**. Lô tô thu theo số vé thực mua. Xì dách và Tiến lên chỉ cộng/trừ vào kết quả cuối ván. Khi chơi bài, ví giữ đủ số xu có thể thua: Tiến lên 5 xu, Xì dách 10 xu mỗi dân và nhà cái 10 xu cho mỗi tụ đối diện. Bầu cua trừ đúng tiền đặt ở từng cửa. Ván bị hủy hoàn tiền vé và giải phóng xu đang giữ.
- Bảng giá thu mua theo xu mỗi con gồm cá rô 3, cá trê 4, cá chép 5, cá diếc 5, cá lóc 7, cá sặc 8, cá bống 10 và cá koi 15. Cá biển gồm cá nục 3, cá thu 5, mực 7 và cá ngựa 13. Cha hoặc mẹ có thể đến quầy, chọn một bé để gửi và nhận **5 xu**. Bé đó rời khỏi hồ sơ của cả hai người.
- Mở **Phòng thay đồ**, chọn mũ/nón, đồ đeo mặt, áo, quần, giày, đồ đeo lưng hoặc bạn nhỏ đi theo (94 món, một số chỉ nhận được khi chơi). Đổi được màu, mặc cả bộ và lưu 3 kiểu phối riêng. Chạm món đồ để xem thử. Bấm **Mua** để trả xu và mặc ngay. Có thể cởi hoặc mặc lại đồ đã mua miễn phí.
- Hồ sơ lưu ví, món cầm tay, xô cá và tủ đồ trên máy chạy game trong `data/accounts.json`. Phòng và ván hiện tại dùng bộ nhớ. Mã hồ sơ được ghi nhớ theo địa chỉ web trong trình duyệt. Dùng **Mã hồ sơ** khi muốn chuyển máy hoặc khi địa chỉ ngrok đổi. Giữ mã riêng như mật khẩu. Khi chuyển server, cần mang theo tệp tài khoản riêng của mình.

## Các bé

- Vừa chào đời là bé tự đi chơi. Cứ khoảng 5 phút bé lại đổi chỗ, luân phiên đủ 13 nơi: trồng cây ở Nông trại, câu cá bờ hồ, đuổi bướm trong Vườn nhà, nhặt quả thông, tìm măng, hái nấm, tung lá phong, chơi với voi, xem vòng quay, nghịch cát, tắm biển, lặn ngắm san hô và nghịch tuyết trên Đỉnh núi. Tới nơi nào bé đội mũ, mang đồ hợp nơi đó.
- Bé ở Nông trại giúp thật: tưới luống khô và bắt sâu cho ba hoặc mẹ.
- Lại gần một bé (bé của ai cũng được) sẽ hiện ba nút: **🤗 Ôm hôn**, **✋ Đánh mông** và **🦶 Đá**. Bị đá thì bé lăn tròn một đoạn, chóng mặt, rồi cười và chạy đi chơi tiếp.
- Mở bản đồ lớn, mục **👶 Các bé nhà mình** cho biết từng bé đang ở đâu. Chạm tên để đi tới. Bé đang ở dưới biển hoặc trên núi thì cần xuống biển hoặc lên núi trước.
- Các bé được lưu trong hồ sơ của cả ba lẫn mẹ. Bé có mặt trong phòng khi ít nhất một người đang giữ chỗ ở đó. Mỗi phòng hiện tối đa 60 bé.
- Vị trí của bé được tính từ ngày sinh và đồng hồ (`public/kids.mjs`), máy chủ và người chơi tự tính ra cùng một chỗ nên nhiều bé cũng không tốn thêm mạng. Phần lưu và ba hành động nằm ở `family.mjs`.

## Mời bạn ở ngoài mạng

Dừng tiến trình game cũ nếu đang dùng cổng 3000. Trong Terminal macOS, từ thư mục `game` chạy:

```sh
bash scripts/play-online.sh
```

Lệnh chạy server, kiểm tra ba kết nối localhost, cài ngrok qua Homebrew nếu thiếu, mở tunnel và kiểm tra lại qua HTTPS/WSS. Nếu ngrok yêu cầu authtoken, lấy từ [trang authtoken](https://dashboard.ngrok.com/get-started/your-authtoken) và dán trực tiếp vào Terminal khi được nhắc. Lệnh in link công khai và giữ cả server lẫn tunnel cho đến khi bấm Ctrl+C.

Muốn chạy game và tunnel riêng, làm theo [hướng dẫn cài ngrok trên macOS](https://ngrok.com/download/mac-os), giữ game đang chạy rồi mở Terminal thứ hai:

```sh
ngrok http http://127.0.0.1:3000
```

Mở URL HTTPS do ngrok hiển thị, tạo phòng ở URL đó rồi mới sao chép link mời. Người ngồi ngay máy chạy server nên mở `http://127.0.0.1:3000` để không phải đi vòng qua ngrok. Khi đã có ai vào bằng địa chỉ công khai, nút Mời bạn ở đó vẫn chép link công khai (`play-online.sh` tự làm bước này). Hồ sơ lưu riêng cho từng địa chỉ, lần đầu cần dán Mã hồ sơ. Khách mở link trên trình duyệt. Gói Free có thể hiển thị trang xác nhận trước khi cho vào game. HTTP và WebSocket dùng cùng host. Nếu phiên bản ngrok hoặc cấu hình riêng thay đổi Host khi chuyển tiếp, cấu hình tunnel giữ Host công khai để khớp Origin. Tắt ngrok khi kết thúc buổi chơi.

Buổi thử đầu tiên nên dùng ba thiết bị, một thiết bị dùng 4G/5G. Chơi tối thiểu 30 phút, mở mục **Kết nối** dưới khu trò chuyện để đọc RTT p95, số lần ngắt và dữ liệu WebSocket theo tab. Thử tắt mạng 15 giây giữa ván rồi trở lại và kiểm tra đúng nhân vật, ghế, phiếu hoặc tay bài. Thời gian nối lại hiển thị trong mục này tính từ lúc game phát hiện mất kết nối và bao gồm thời gian ngắt mạng. Khi đối chiếu ngưỡng 5 giây, bấm giờ riêng từ lúc bật mạng trở lại. Mốc xem xét là p95 RTT dưới 200 ms và kết nối lại trong 5 giây kể từ lúc mạng hoạt động trở lại, trong giới hạn giữ ghế. Các số này cần đo trong buổi chơi thật.

Chat giọng nói dùng kết nối WebRTC riêng giữa các trình duyệt. Mặc định game dùng STUN. Mạng hạn chế có thể cần TURN. Khi có hạ tầng TURN, đặt `VOICE_ICE_SERVERS` thành mảng JSON các cấu hình ICE trước khi chạy server. Dùng thông tin TURN hạn chế phạm vi và có hạn sử dụng vì trình duyệt người chơi nhận cấu hình này.

## Luật bản chơi thử

- **Lô tô** gọi ngẫu nhiên các số 1–90 với khoảng cách 4 giây. Mỗi người chọn 1–5 vé trước khi chủ bàn bắt đầu, giá 5 xu/vé. Mỗi bot góp 1 vé. Người Kinh thắng nhận toàn bộ quỹ vé. Nếu nhiều người cùng thắng, quỹ chia đều, xu lẻ chia theo thứ tự ghế. Mỗi vé có ba hàng, mỗi hàng năm số trên chín cột. Cột đầu là 1–9, các cột tiếp theo theo hàng chục, cột cuối là 80–90. Số tăng từ trên xuống trong mỗi cột. Các vé của cùng người dùng các số khác nhau. Bấm đánh dấu các ô đã gọi và chọn **Kinh!** khi đủ một hàng. Sau yêu cầu hợp lệ đầu tiên có 5 giây để nhận đồng thắng từ các hàng hoàn thành ở cùng lượt gọi số với hàng báo Kinh đầu tiên. Khi đánh dấu, nhân vật dùng bút ghi. Sau khi báo Kinh hợp lệ, nhân vật nhảy lên rồi chọi từng ghế còn lại, kể cả bot.
- **Xì dách** ưu tiên người thật ngồi đầu tiên tại bàn làm nhà cái trong các ván sau đó. Khi người này rời bàn, ghế người thật tiếp theo làm cái. Có thể chạm bộ bài hoặc nút **Rút lá** khi tới lượt. Mỗi lượt thao tác có 20 giây. Hai lá đầu có hai Át là xì bàn, Át với 10/J/Q/K là xì dách. Át tính 1, 10 hoặc 11 để có tổng hợp lệ cao nhất. Dân rút trước, cái rút sau. Người đang rút giữ lượt, được lấy thêm tối đa ba lá và từ 16 điểm có thể dằn. Hết giờ, máy rút tới ít nhất 16 hoặc khi tay tự chốt. Xì bàn thắng xì dách, rồi đến ngũ linh, điểm thường và quắc. Trong nhóm ngũ linh, tổng thấp hơn thắng. Cái so riêng từng dân. Bằng nhau cái ăn theo quy ước của bàn này. Mỗi tụ thắng được 5 xu, bên thua mất 5 xu. Khi bên thắng có xì bàn hoặc ngũ linh, mức chuyển là 10 xu. Xì dách thường vẫn tính 5 xu.
- **Bầu cua** do NPC gấu trúc làm cái. Chủ bàn mở lượt cược đầu. Mỗi lượt nhận cược trong 9 giây. Chọn mệnh giá 1, 2 hoặc 5 xu, rồi chạm một hoặc nhiều cửa bao nhiêu lần tùy số dư. Mỗi lượt đặt trừ đúng số xu đã chọn. Hết giờ khóa cược, nhà cái lắc rồi mở ba mặt. Cửa trúng được hoàn khoản đã đặt và thêm một lần khoản đặt cho mỗi mặt trùng. Sau thời gian hiện kết quả sẽ mở 9 giây mới. Rời bàn sau khi đặt vẫn nhận kết quả vào ví. Nếu máy chủ dừng giữa vòng, khoản đặt đang chờ được hoàn lại khi mở lại máy chủ.

- **Tiến lên miền Nam** dùng một bộ 52 lá. Bàn 2–4 ghế chia 13 lá/người, 5 ghế chia 10 và 6 ghế chia 8. Thắng được cộng 5 xu nhân với số ghế đã chơi, kể cả bot và người thắng. Mỗi người thua mất 5 xu. Khi đồng tới trắng, giải chia đều và xu lẻ phân theo thứ tự ghế. Người thật ngồi đầu tiên đánh mở mỗi ván bằng một bộ hợp lệ. Bộ bài úp hiển thị số lá còn lại sau khi chia, phần bài đó để riêng. Có đánh lá lẻ, đôi, sám, sảnh, tứ quý và ba hoặc bốn đôi thông. Hỗ trợ chặt trong lượt. Bốn đôi thông có thể chặt ngoài lượt lên heo, tứ quý hoặc ba đôi thông theo luật bàn. Người bỏ lượt chờ vòng mới hoặc quay lại bằng chặt ngoài lượt. Hết giờ tự bỏ lượt hoặc mở bằng một lá nếu đang dẫn vòng. Ai hết bài trước thắng. Luật tới trắng của bàn gồm tứ quý 2, sảnh rồng từ 3 đến Át và sáu đôi.
- Ở hai bàn bài, người làm cái phát bài bằng hoạt ảnh. Người chơi thấy bài của mình và những lá đã đánh công khai. Tiến lên có động tác đạp lá khi đánh. Xì dách hiển thị kết quả từng người so với nhà cái. Người hoặc bot thắng Xì dách và Tiến lên xoay, nhảy và có pháo bông cho tới khi vào ván mới.
- Nếu người chơi rời bàn hoặc hết thời gian giữ ghế giữa ván bài, ván dừng để cả bàn có thể chơi lại. Lô tô vẫn tiếp tục khi còn ít nhất hai người.

## Kiểm tra

Chạy `npm test`. Kiểm tra tích hợp đi qua bộ xử lý HTTP/WebSocket thực bằng luồng kết nối trong bộ nhớ. Các bài kiểm tra kiểm chứng phòng 3 người, giới hạn phòng, di chuyển, chat, emoji, chia phiếu và bài riêng, kết nối lại giữa ván, chơi đến kết quả và chơi lại ở cả ba bàn. Bài kiểm tra rời phòng xác minh chỗ trống được trả ngay và phiên cũ hết hiệu lực.

Chạy `npm run smoke -- https://<dia-chi-ngrok>` để kiểm tra lại HTTP và ba kết nối WebSocket qua endpoint thật. Báo cáo gồm p95 RTT, thời gian nối lại và KiB thông điệp trong lần kiểm tra. KiB này chưa bao gồm tầng giao thức và chỉ dùng để so sánh giữa hai lần chạy. Ba kết nối tự động xuất phát từ cùng máy chạy lệnh, vì vậy cần thử thêm điện thoại trên 4G/5G.

bash scripts/play-online.sh