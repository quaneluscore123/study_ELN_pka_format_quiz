{
"title": "CSE703102 - Ôn tập và thi thử Thương mại điện tử",
"course": "Học phần CSE703102 - Thương mại điện tử",
"department": "Khoa Hệ thống thông tin - Trường Công nghệ thông tin - Đại học Phenikaa",
"sections": [
{
"section_name": "BUỔI 3 - Hạ tầng công nghệ TMĐT",
"questions": [
{
"id": "3.1",
"question": "Vì sao trang chỉ truy cập được qua bộ lọc bằng JavaScript thường không được lập chỉ mục?",
"options": {
"A": "Vì nội dung quá dài",
"B": "Vì không có liên kết trỏ tới nên bước thu thập không phát hiện được địa chỉ",
"C": "Vì trang tải chậm",
"D": "Vì thiếu chứng thư số"
},
"correct_answer": "B",
"explanation": "Bước thu thập phát hiện trang bằng cách đi theo liên kết."
},
{
"id": "3.2",
"question": "Hệ thống tên miền thực hiện chức năng gì?",
"options": {
"A": "Mã hoá dữ liệu truyền",
"B": "Chuyển tên miền thành địa chỉ IP",
"C": "Nén nội dung trang web",
"D": "Cân bằng tải giữa các máy chủ"
},
"correct_answer": "B",
"explanation": "Phân giải tên miền diễn ra trước khi kết nối được mở."
},
{
"id": "3.3",
"question": "Yêu cầu nào là bắt buộc về mặt kỹ thuật khi triển khai HTTPS?",
"options": {
"A": "Chỉ bật HTTPS cho trang thanh toán",
"B": "Bật HTTPS toàn site kèm chuyển hướng bắt buộc từ kết nối không mã hoá",
"C": "Dùng chứng thư tự phát hành",
"D": "Tắt bộ nhớ đệm trình duyệt"
},
"correct_answer": "B",
"explanation": "Không chuyển hướng bắt buộc thì người gõ địa chỉ thiếu vẫn đi vào kết nối không mã hoá."
},
{
"id": "3.4",
"question": "Bộ nhớ đệm ở tầng ứng dụng mang lại lợi ích nào và kèm rủi ro nào?",
"options": {
"A": "Giảm truy vấn cơ sở dữ liệu; rủi ro là dữ liệu cũ khi giá hoặc tồn kho thay đổi",
"B": "Tăng dung lượng lưu trữ, rủi ro là mất dữ liệu",
"C": "Mã hoá dữ liệu; rủi ro là chậm hơn",
"D": "Cân bằng tải; rủi ro là tốn băng thông"
},
"correct_answer": "A",
"explanation": "Phải xử lý việc làm mới bộ nhớ đệm khi dữ liệu nguồn thay đổi."
},
{
"id": "3.5",
"question": "Thiết kế đáp ứng nghĩa là:",
"options": {
"A": "Website tải nhanh trên mọi mạng",
"B": "Bố cục tự điều chỉnh theo kích thước màn hình thiết bị",
"C": "Website có phiên bản riêng cho điện thoại ở tên miền khác",
"D": "Website trả lời khách hàng tự động"
},
"correct_answer": "B",
"explanation": "Một mã nguồn phục vụ mọi kích thước màn hình, khác với việc làm phiên bản riêng."
},
{
"id": "3.6",
"question": "Bản sao chỉ đọc của cơ sở dữ liệu được dùng để:",
"options": {
"A": "Thay thế bản sao lưu",
"B": "Giảm tải cho cơ sở dữ liệu chính bằng cách phục vụ các truy vấn đọc nhiều",
"C": "Tăng tốc ghi đơn hàng",
"D": "Mã hoá dữ liệu khi lưu"
},
"correct_answer": "B",
"explanation": "Cơ sở dữ liệu chính tập trung xử lý ghi, bản sao phục vụ đọc như xem sản phẩm."
},
{
"id": "3.7",
"question": "Mạng phân phối nội dung có vai trò gì?",
"options": {
"A": "Thay thế cơ sở dữ liệu chính",
"B": "Đưa tệp tĩnh tới người dùng từ vị trí gần nhất và hấp thụ tấn công cạn tài nguyên",
"C": "Tạo chứng thư số",
"D": "Mã hoá mật khẩu người dùng"
},
"correct_answer": "B",
"explanation": "Với cửa hàng nhiều ảnh, đây là tầng có tác động lớn nhất tới tốc độ tải."
},
{
"id": "3.8",
"question": "Dữ liệu nào phù hợp với cơ sở dữ liệu phi quan hệ?",
"options": {
"A": "Bảng đơn hàng và công nợ",
"B": "Nhật ký hành vi người dùng và dữ liệu phiên",
"C": "Bảng tài khoản kế toán",
"D": "Bảng hoá đơn điện tử"
},
"correct_answer": "B",
"explanation": "Dữ liệu khối lượng lớn, lược đồ không đồng nhất, không đòi hỏi giao dịch nguyên tử."
},
{
"id": "3.9",
"question": "Vì sao số lượng tên miền bên thứ ba trên một trang ảnh hưởng tới tốc độ tải?",
"options": {
"A": "Vì mỗi tên miền chiếm thêm dung lượng ổ đĩa",
"B": "Vì mỗi tên miền phát sinh thêm một lần phân giải tên miền và mở kết nối",
"C": "Vì làm tăng kích thước ảnh",
"D": "Vì làm giảm dung lượng bộ nhớ đệm trình duyệt"
},
"correct_answer": "B",
"explanation": "Độ trễ phân giải và thiết lập kết nối cộng thêm vào tổng thời gian tải."
},
{
"id": "3.10",
"question": "Một website thương mại điện tử nên thiết kế cơ chế nào khi hệ thống bên ngoài không phản hồi?",
"options": {
"A": "Hiển thị lỗi và huỷ đơn ngay",
"B": "Ghi lại yêu cầu và thử lại sau, không để mất đơn của khách",
"C": "Chuyển khách sang website khác",
"D": "Tự động giảm giá đơn hàng"
},
"correct_answer": "B",
"explanation": "Suy giảm có kiểm soát là nguyên tắc thiết kế cho mọi tích hợp bên thứ ba."
},
{
"id": "3.11",
"question": "Lợi ích chính của việc phân tầng trong kiến trúc mạng là:",
"options": {
"A": "Tăng tốc độ truyền dữ liệu",
"B": "Cho phép thay đổi công nghệ ở một tầng mà không phải sửa các tầng khác",
"C": "Giảm chi phí thiết bị",
"D": "Bảo đảm dữ liệu được mã hoá"
},
"correct_answer": "B",
"explanation": "Đây là điều kiện để Internet mở rộng mà không cần thiết kế lại."
},
{
"id": "3.12",
"question": "Tầng nào trong mô hình TCP/IP chịu trách nhiệm định tuyến gói tin giữa các mạng khác nhau?",
"options": {
"A": "Tầng truy cập mạng",
"B": "Tầng Internet",
"C": "Tầng vận chuyển",
"D": "Tầng ứng dụng"
},
"correct_answer": "B",
"explanation": "Tầng Internet dùng địa chỉ IP để định tuyến gói giữa các mạng."
},
{
"id": "3.13",
"question": "Phát biểu nào về địa chỉ IP là đúng?",
"options": {
"A": "Một tên miền chỉ có thể trỏ tới một địa chỉ IP duy nhất",
"B": "Một tên miền có thể trỏ tới nhiều địa chỉ IP để phân tải và dự phòng",
"C": "Địa chỉ IP do người dùng tự chọn",
"D": "Địa chỉ IP thay thế cho chứng thư số"
},
"correct_answer": "B",
"explanation": "Nhiều bản ghi cho một tên miền là cơ sở của cân bằng tải và dự phòng."
},
{
"id": "3.14",
"question": "Giao diện lập trình ứng dụng trong bối cảnh thương mại điện tử dùng để:",
"options": {
"A": "Thiết kế giao diện người dùng",
"B": "Cho phép các hệ thống khác nhau trao đổi dữ liệu theo hợp đồng đã định",
"C": "Nén ảnh sản phẩm",
"D": "Tạo chứng thư số"
},
"correct_answer": "B",
"explanation": "Đây là cơ chế tích hợp với cổng thanh toán, đơn vị vận chuyển và hệ thống hoá đơn."
},
{
"id": "3.15",
"question": "Kiến trúc dịch vụ nhỏ KHÔNG phù hợp trong điều kiện nào?",
"options": {
"A": "Lưu lượng rất lớn và nhiều nhóm phát triển song song",
"B": "Đội ngũ ít người, lưu lượng còn thấp",
"C": "Cần mở rộng độc lập từng phần",
"D": "Cần cô lập lỗi giữa các chức năng"
},
"correct_answer": "B",
"explanation": "Kiến trúc này chuyển độ phức tạp từ mã nguồn sang vận hành, không đáng khi quy mô nhỏ."
},
{
"id": "3.16",
"question": "Hạng mục nào KHÔNG thuộc tầng dữ liệu trong kiến trúc website thương mại điện tử?",
"options": {
"A": "Cơ sở dữ liệu chính",
"B": "Bản sao chỉ đọc",
"C": "Nơi lưu tệp ảnh",
"D": "Bộ cân bằng tải"
},
"correct_answer": "D",
"explanation": "Bộ cân bằng tải thuộc tầng phân phối."
},
{
"id": "3.17",
"question": "Khác biệt cốt lõi giữa HTTP và HTTPS là:",
"options": {
"A": "HTTPS nén dữ liệu tốt hơn",
"B": "HTTPS mã hoá kênh truyền và xác thực danh tính máy chủ qua chứng thư số",
"C": "HTTPS dùng cổng 80",
"D": "HTTPS không cần tên miền"
},
"correct_answer": "B",
"explanation": "HTTPS bảo đảm tính bí mật và tính toàn vẹn của dữ liệu trên đường truyền."
},
{
"id": "3.18",
"question": "Dịch vụ hạ tầng đám mây mang lại ưu điểm nào so với tự dựng máy chủ?",
"options": {
"A": "Không cần cấu hình bảo mật",
"B": "Năng lực tính toán điều chỉnh theo nhu cầu, chi phí biến đổi theo mức sử dụng",
"C": "Loại bỏ nhu cầu sao lưu",
"D": "Không cần theo dõi hệ thống"
},
"correct_answer": "B",
"explanation": "Ưu điểm là tính co giãn; các nghĩa vụ về cấu hình và sao lưu vẫn thuộc doanh nghiệp."
},
{
"id": "3.19",
"question": "Dữ liệu có cấu trúc cho sản phẩm được khai báo nhằm mục đích:",
"options": {
"A": "Tăng tốc tải trang",
"B": "Mô tả thông tin sản phẩm theo định dạng máy đọc được để hiển thị kết quả phong phú",
"C": "Mã hoá giá bán",
"D": "Chặn lập chỉ mục"
},
"correct_answer": "B",
"explanation": "Đây là hạng mục thuộc trụ cột kỹ thuật của tối ưu công cụ tìm kiếm."
},
{
"id": "3.20",
"question": "Loại cơ sở dữ liệu nào phù hợp nhất cho dữ liệu đơn hàng và vì sao?",
"options": {
"A": "Phi quan hệ, vì mở rộng ngang dễ",
"B": "Quan hệ, vì hỗ trợ giao dịch bảo đảm nhiều thao tác cùng thành công hoặc cùng thất bại",
"C": "Phi quan hệ, vì lược đồ linh hoạt",
"D": "Quan hệ, vì lưu được ảnh sản phẩm"
},
"correct_answer": "B",
"explanation": "Trừ tồn kho, ghi thanh toán và tạo bản ghi đơn phải là một giao dịch nguyên tử."
},
{
"id": "3.21",
"question": "Trong kiến trúc bốn tầng của website thương mại điện tử, tầng nào nằm ngoài kiểm soát của doanh nghiệp?",
"options": {
"A": "Tầng khách",
"B": "Tầng phân phối",
"C": "Tầng ứng dụng",
"D": "Tầng dữ liệu"
},
"correct_answer": "A",
"explanation": "Không biết trước thiết bị, tốc độ mạng và phiên bản trình duyệt của người dùng."
},
{
"id": "3.22",
"question": "Sơ đồ trang khai báo cho công cụ tìm kiếm có tác dụng gì?",
"options": {
"A": "Chặn thu thập các trang không mong muốn",
"B": "Khai báo danh sách địa chỉ cần thu thập, giúp phát hiện trang nhanh hơn",
"C": "Hợp nhất tín hiệu của các trang trùng lặp",
"D": "Mã hoá nội dung trang"
},
"correct_answer": "B",
"explanation": "Chặn thu thập là chức năng của tệp robots; hợp nhất tín hiệu là thẻ trang chuẩn."
},
{
"id": "3.23",
"question": "Việc nén ảnh và dùng định dạng ảnh hiện đại tác động tới yếu tố nào nhiều nhất?",
"options": {
"A": "Độ chính xác đơn hàng",
"B": "Thời gian tải trang trên mạng di động",
"C": "Tỷ lệ hoàn hàng",
"D": "Chi phí lưu trữ cơ sở dữ liệu"
},
"correct_answer": "B",
"explanation": "Ảnh chiếm phần lớn dung lượng trang trong thương mại điện tử."
},
{
"id": "3.24",
"question": "Trong thương mại điện tử, vấn đề kỹ thuật đặc thù do bộ lọc và sắp xếp gây ra là:",
"options": {
"A": "Tốc độ tải chậm",
"B": "Sinh rất nhiều địa chỉ khác nhau cho cùng một tập sản phẩm, gây trùng lặp nội dung",
"C": "Mất dữ liệu đơn hàng",
"D": "Sai lệch tồn kho"
},
"correct_answer": "B",
"explanation": "Khắc phục bằng thẻ trang chuẩn trỏ về danh mục gốc và chặn lập chỉ mục biến thể không có truy vấn riêng."
},
{
"id": "3.25",
"question": "Giao thức nào bảo đảm dữ liệu tới đúng thứ tự và không mất gói?",
"options": {
"A": "UDP",
"B": "TCP",
"C": "IP",
"D": "ARP"
},
"correct_answer": "B",
"explanation": "TCP có cơ chế xác nhận và truyền lại; UDP không bảo đảm."
}
]
},
{
"section_name": "BUỔI 4 - Hệ thống thanh toán điện tử",
"questions": [
{
"id": "4.1",
"question": "Phát biểu nào về việc lưu mã bảo mật in trên thẻ là đúng?",
"options": {
"A": "Được lưu nếu đã mã hoá",
"B": "Không được lưu trong mọi trường hợp theo tiêu chuẩn an toàn dữ liệu thẻ",
"C": "Được lưu trong 90 ngày",
"D": "Được lưu nếu khách đồng ý"
},
"correct_answer": "B",
"explanation": "Đây là một trong những quy định tuyệt đối của bộ tiêu chuẩn."
},
{
"id": "4.2",
"question": "Vai trò của cổng thanh toán là:",
"options": {
"A": "Giữ tiền của người mua",
"B": "Chuyển tiếp yêu cầu thanh toán giữa cửa hàng và hệ thống ngân hàng, và trả về kết quả",
"C": "Phát hành thẻ",
"D": "Kiểm định chất lượng hàng hoá"
},
"correct_answer": "B",
"explanation": "Cổng thanh toán là lớp trung gian kỹ thuật, không phải nơi giữ tiền."
},
{
"id": "4.3",
"question": "Cặp đánh đổi thường gặp nhất trong thiết kế thanh toán điện tử là:",
"options": {
"A": "An toàn và tiện lợi",
"B": "Tốc độ và màu sắc",
"C": "Kiểm toán và lưu trữ",
"D": "Tương tác và dung lượng"
},
"correct_answer": "A",
"explanation": "Mỗi bước xác thực bổ sung làm giảm tỷ lệ hoàn tất thanh toán."
},
{
"id": "4.4",
"question": "Cơ chế tâm lý khiến phí vận chuyển xuất hiện muộn gây bỏ giỏ hàng là:",
"options": {
"A": "Hiệu ứng khan hiếm",
"B": "Hiệu ứng neo giá bị phá ở bước cuối",
"C": "Hiệu ứng đám đông",
"D": "Hiệu ứng sở hữu"
},
"correct_answer": "B",
"explanation": "Khách đã neo kỳ vọng vào giá sản phẩm nên phí phát sinh bị cảm nhận như bị đội giá."
},
{
"id": "4.5",
"question": "Trong trường hợp thanh toán bị trừ tiền nhưng đơn không được tạo, nguyên nhân kỹ thuật thường là:",
"options": {
"A": "Ảnh sản phẩm quá nặng",
"B": "Xử lý thông báo kết quả từ cổng thanh toán không đúng hoặc giao dịch không nguyên tử",
"C": "Tên miền hết hạn",
"D": "Thiếu chứng thư số"
},
"correct_answer": "B",
"explanation": "Đây là lý do việc trừ tồn kho, ghi thanh toán và tạo đơn phải nằm trong một giao dịch."
},
{
"id": "4.6",
"question": "Hướng cân bằng hợp lý giữa an toàn và tiện lợi trong thanh toán là:",
"options": {
"A": "Bỏ mọi bước xác thực",
"B": "Xác thực theo mức rủi ro: siết với giao dịch giá trị lớn, thiết bị mới, địa chỉ khác thường lệ",
"C": "Luôn yêu cầu xác thực hai yếu tố cho mọi giao dịch",
"D": "Chỉ cho thanh toán khi nhận hàng"
},
"correct_answer": "B",
"explanation": "Giao dịch thông thường đi qua nhanh, chỉ nâng mức xác thực khi có dấu hiệu bất thường."
},
{
"id": "4.7",
"question": "Kỹ thuật mã hoá tham chiếu cho phép doanh nghiệp:",
"options": {
"A": "Đọc được số thẻ khi cần",
"B": "Thực hiện thanh toán lặp lại mà không lưu số thẻ thật",
"C": "Bỏ qua yêu cầu tuân thủ",
"D": "Giảm phí giao dịch"
},
"correct_answer": "B",
"explanation": "Đây là cách hỗ trợ mua một lần nhấn và gói đăng ký định kỳ một cách an toàn."
},
{
"id": "4.8",
"question": "Dấu hiệu nào thường được dùng để phát hiện giao dịch gian lận?",
"options": {
"A": "Đơn hàng có giá trị nhỏ",
"B": "Địa chỉ giao khác thường lệ, thiết bị mới, nhiều lần thử thanh toán thất bại liên tiếp",
"C": "Khách hàng dùng ví điện tử",
"D": "Đơn hàng đặt vào giờ làm việc"
},
"correct_answer": "B",
"explanation": "Hệ chấm điểm rủi ro tổng hợp nhiều dấu hiệu bất thường thay vì một dấu hiệu đơn lẻ."
},
{
"id": "4.9",
"question": "Bên phát hành thẻ trong vòng đời giao dịch là:",
"options": {
"A": "Ngân hàng của người bán",
"B": "Ngân hàng hoặc tổ chức phát hành thẻ cho người mua",
"C": "Cổng thanh toán",
"D": "Đơn vị vận chuyển"
},
"correct_answer": "B",
"explanation": "Bên thu nhận là ngân hàng phục vụ người bán."
},
{
"id": "4.10",
"question": "Bộ tiêu chuẩn an toàn dữ liệu thẻ phiên bản 4.0 bổ sung yêu cầu nào?",
"options": {
"A": "Bỏ yêu cầu mã hoá",
"B": "Xác thực nhiều yếu tố cho mọi truy cập vào môi trường dữ liệu thẻ",
"C": "Chỉ áp dụng cho ngân hàng",
"D": "Cho phép lưu mã bảo mật thẻ"
},
"correct_answer": "B",
"explanation": "Phiên bản 4.0 có hiệu lực đầy đủ từ tháng 4 năm 2025."
},
{
"id": "4.11",
"question": "Trong vòng đời giao dịch thẻ, cấp phép khác quyết toán ở điểm nào?",
"options": {
"A": "Cấp phép là bước tiền đã chuyển về tài khoản người bán",
"B": "Cấp phép chỉ xác nhận giao dịch có thể thực hiện và giữ hạn mức; tiền chuyển ở bước quyết toán",
"C": "Quyết toán diễn ra trước cấp phép",
"D": "Hai bước là một"
},
"correct_answer": "B",
"explanation": "Doanh nghiệp không được coi tiền đã về khi mới có cấp phép."
},
{
"id": "4.12",
"question": "Chi phí nào của thanh toán điện tử thường bị doanh nghiệp nhỏ bỏ sót khi tính giá bán?",
"options": {
"A": "Phí cổng thanh toán và phí trên mỗi giao dịch",
"B": "Chi phí thuê tên miền",
"C": "Chi phí thiết kế logo",
"D": "Chi phí in danh thiếp"
},
"correct_answer": "A",
"explanation": "Phí giao dịch tính theo tỷ lệ doanh thu nên ảnh hưởng trực tiếp tới biên lợi nhuận gộp."
},
{
"id": "4.13",
"question": "Khi cổng thanh toán trả kết quả muộn, hệ thống cửa hàng nên:",
"options": {
"A": "Coi giao dịch là thất bại và huỷ đơn",
"B": "Giữ đơn ở trạng thái chờ, đối chiếu lại theo thông báo từ cổng và không tạo đơn trùng",
"C": "Yêu cầu khách thanh toán lại ngay",
"D": "Tự động hoàn tiền"
},
"correct_answer": "B",
"explanation": "Xử lý sai luồng này có thể dẫn tới trừ tiền hai lần hoặc mất đơn."
},
{
"id": "4.14",
"question": "Việc hiển thị đủ chi phí sớm tại trang sản phẩm mang lại lợi ích kép nào?",
"options": {
"A": "Giảm chi phí vận chuyển và tăng tồn kho",
"B": "Đáp ứng nghĩa vụ công khai giá và giảm nguyên nhân bỏ giỏ hàng số một",
"C": "Tăng giá bán và giảm thuế",
"D": "Giảm phí cổng thanh toán"
},
"correct_answer": "B",
"explanation": "Vừa là yêu cầu pháp lý vừa là biện pháp tăng chuyển đổi."
},
{
"id": "4.15",
"question": "Tại sao ví điện tử có tỷ lệ hoàn tất thanh toán cao hơn thẻ trong nhiều trường hợp?",
"options": {
"A": "Vì phí giao dịch thấp hơn",
"B": "Vì số bước nhập thông tin ít hơn và thông tin đã được lưu sẵn trong ví",
"C": "Vì không cần kết nối Internet",
"D": "Vì không phát sinh nghĩa vụ thuế"
},
"correct_answer": "B",
"explanation": "Giảm số bước thao tác làm giảm tỷ lệ rơi ở trang thanh toán."
},
{
"id": "4.16",
"question": "Biện pháp kiểm soát rủi ro đối soát với hàng thu tiền hộ là:",
"options": {
"A": "Đối soát theo tổng số tiền mỗi tháng",
"B": "Đối soát theo từng vận đơn và đặt hạn mức tiền thu hộ tồn đọng với mỗi đối tác",
"C": "Bỏ phương thức thu tiền hộ",
"D": "Chỉ giao trong nội thành"
},
"correct_answer": "B",
"explanation": "Đối soát theo tổng che mất sai lệch ở từng vận đơn cụ thể."
},
{
"id": "4.17",
"question": "Hoá đơn điện tử theo quy định hiện hành phải có yếu tố nào?",
"options": {
"A": "Chữ ký tay của người bán",
"B": "Chữ ký số và được truyền tới cơ quan thuế theo định dạng chuẩn",
"C": "Con dấu đỏ scan",
"D": "Ảnh chụp hàng hoá"
},
"correct_answer": "B",
"explanation": "Với hàng nghìn đơn mỗi tháng, việc lập hoá đơn phải được tự động hoá."
},
{
"id": "4.18",
"question": "Lợi ích kinh tế trực tiếp của việc áp dụng xác thực giao dịch trực tuyến đúng cách là:",
"options": {
"A": "Giảm phí cổng thanh toán",
"B": "Trách nhiệm với giao dịch gian lận chuyển sang bên phát hành thẻ",
"C": "Tăng giá trị đơn hàng",
"D": "Giảm thời gian giao hàng"
},
"correct_answer": "B",
"explanation": "Đây là lợi ích kinh tế, không chỉ là yêu cầu tuân thủ."
},
{
"id": "4.19",
"question": "Rủi ro đặc thù nào của phương thức giao hàng thu tiền là lớn nhất?",
"options": {
"A": "Rò rỉ số thẻ",
"B": "Tỷ lệ từ chối nhận hàng cao vì chi phí đổi ý của khách bằng không",
"C": "Phí cổng thanh toán cao",
"D": "Không xuất được hoá đơn"
},
"correct_answer": "B",
"explanation": "Khách không trả tiền trước nên không có chi phí nào ràng buộc quyết định."
},
{
"id": "4.20",
"question": "Thanh tiến trình trong quy trình thanh toán có tác dụng gì?",
"options": {
"A": "Tăng tốc xử lý thanh toán",
"B": "Giảm sự không chắc chắn: người dùng chịu đựng ba bước đã biết trước tốt hơn hai bước không rõ còn mấy bước",
"C": "Bảo mật thông tin thẻ",
"D": "Giảm phí giao dịch"
},
"correct_answer": "B",
"explanation": "Đây là biện pháp về trải nghiệm, tác động tới tỷ lệ hoàn tất."
},
{
"id": "4.21",
"question": "Biện pháp nào khắc phục đúng nguyên nhân bỏ giỏ do bắt buộc tạo tài khoản?",
"options": {
"A": "Giảm giá 10% cho đơn đầu tiên",
"B": "Cho phép thanh toán với tư cách khách và chỉ mời tạo tài khoản sau khi đơn hoàn tất",
"C": "Thêm phương thức thanh toán",
"D": "Tăng tốc tải trang"
},
"correct_answer": "B",
"explanation": "Sau khi đơn hoàn tất, động cơ tạo tài khoản của khách là theo dõi đơn hàng."
},
{
"id": "4.22",
"question": "Phương thức thanh toán nào có tỷ lệ sử dụng cao nhất trong thương mại điện tử nội địa Việt Nam tính đến 2026?",
"options": {
"A": "Thẻ tín dụng quốc tế",
"B": "Thanh toán bằng mã phản hồi nhanh",
"C": "Chuyển khoản quốc tế",
"D": "Tiền điện tử"
},
"correct_answer": "B",
"explanation": "Mã QR và ví điện tử là các phương thức phổ biến nhất; thiếu chúng làm mất khách hàng."
},
{
"id": "4.23",
"question": "Nguyên tắc giảm phạm vi tiếp xúc với dữ liệu thẻ được thực hiện bằng cách:",
"options": {
"A": "Mã hoá cơ sở dữ liệu chứa số thẻ",
"B": "Cho khách nhập thẻ trực tiếp vào biểu mẫu của tổ chức thanh toán, website chỉ nhận mã tham chiếu",
"C": "Lưu số thẻ ở dạng băm",
"D": "Chỉ cho thanh toán khi nhận hàng"
},
"correct_answer": "B",
"explanation": "Dữ liệu thẻ chưa từng đi qua hệ thống thì không thể bị lấy dù hệ thống bị xâm nhập."
},
{
"id": "4.24",
"question": "Yêu cầu nào KHÔNG thuộc sáu yêu cầu của hệ thống thanh toán điện tử?",
"options": {
"A": "An toàn",
"B": "Khả năng kiểm toán và đối soát",
"C": "Khả năng tương tác giữa các hệ thống",
"D": "Giao diện nhiều màu sắc"
},
"correct_answer": "D",
"explanation": "Sáu yêu cầu: an toàn, tiện lợi, chi phí thấp, tương tác, kiểm toán, mở rộng."
},
{
"id": "4.25",
"question": "Khi hệ thống chấm điểm gian lận từ chối đơn hàng của khách ở một số địa bàn với tỷ lệ cao hơn hẳn, doanh nghiệp cần:",
"options": {
"A": "Giữ nguyên vì hệ thống tự học",
"B": "Đo tỷ lệ từ chối theo từng nhóm và rà soát khi chênh lệch lớn",
"C": "Tăng ngưỡng từ chối cho mọi đơn",
"D": "Ngừng bán ở địa bàn đó"
},
"correct_answer": "B",
"explanation": "Mô hình học từ dữ liệu lịch sử nên có thể tái tạo thiên lệch trong dữ liệu."
}
]
},
{
"section_name": "BUỔI 5 - Marketing điện tử: nền tảng và chiến lược",
"questions": [
{
"id": "5.1",
"question": "Nguyên nhân bỏ giỏ hàng đứng đầu trong nhiều nghiên cứu là:",
"options": {
"A": "Thiếu phương thức thanh toán",
"B": "Phí vận chuyển xuất hiện muộn",
"C": "Tải trang chậm",
"D": "Thiếu tín hiệu tin cậy"
},
"correct_answer": "B",
"explanation": "Cơ chế là hiệu ứng neo giá bị phá ở bước cuối."
},
{
"id": "5.2",
"question": "Điểm chung của các nguyên nhân bỏ giỏ hàng là:",
"options": {
"A": "Thuộc về chất lượng sản phẩm",
"B": "Thuộc về trải nghiệm và niềm tin, vì người đã thêm giỏ nghĩa là đã chấp nhận sản phẩm và giá",
"C": "Thuộc về giá quá cao",
"D": "Thuộc về thiếu quảng cáo"
},
"correct_answer": "B",
"explanation": "Do đó biện pháp khắc phục nằm ở quy trình và giao diện, không ở sản phẩm."
},
{
"id": "5.3",
"question": "Thứ tự ba bước của quy trình phân khúc, nhắm mục tiêu và định vị:",
"options": {
"A": "Định vị, phân khúc, nhắm mục tiêu",
"B": "Phân khúc, nhắm mục tiêu, định vị",
"C": "Nhằm mục tiêu, định vị, phân khúc",
"D": "Phân khúc, định vị, nhằm mục tiêu"
},
"correct_answer": "B",
"explanation": "Phải chia nhóm trước, chọn nhóm sau, rồi mới xác định thông điệp."
},
{
"id": "5.4",
"question": "Nhóm tiêu chí phân khúc nào có giá trị dự báo hành vi mua cao nhất?",
"options": {
"A": "Nhân khẩu học",
"B": "Địa lý",
"C": "Hành vi",
"D": "Tâm lý"
},
"correct_answer": "C",
"explanation": "Hành vi là biểu hiện đã xảy ra của nhu cầu, được ghi nhận tự động và cập nhật liên tục."
},
{
"id": "5.5",
"question": "Yêu cầu bắt buộc khi đo phễu chuyển đổi là:",
"options": {
"A": "Đo trên toàn bộ lưu lượng gộp chung",
"B": "Đo riêng theo từng nguồn lưu lượng",
"C": "Chỉ đo vào cuối tháng",
"D": "Chỉ đo trên thiết bị máy tính"
},
"correct_answer": "B",
"explanation": "Gộp chung sẽ che mất chênh lệch chuyển đổi rất lớn giữa các nguồn."
},
{
"id": "5.6",
"question": "Với phễu 10.000 phiên và 280 đơn hoàn tất, tỷ lệ chuyển đổi toàn phễu là:",
"options": {
"A": "2,8%",
"B": "28%",
"C": "0,28%",
"D": "3,5%"
},
"correct_answer": "A",
"explanation": "280 chia 10.000 bằng 2,8 phần trăm."
},
{
"id": "5.7",
"question": "Một phân khúc dùng được phải thoả bốn điều kiện, trong đó điều kiện nào hay bị bỏ qua nhất?",
"options": {
"A": "Đo lường được về quy mô",
"B": "Tiếp cận được qua kênh cụ thể",
"C": "Phản ứng khác biệt với thông điệp so với nhóm khác",
"D": "Đủ lớn để sinh lời"
},
"correct_answer": "C",
"explanation": "Nếu hai nhóm phản ứng giống nhau thì việc chia thành hai nhóm không có ý nghĩa quản trị."
},
{
"id": "5.8",
"question": "Bước nào trong chuỗi hoạt động của công cụ tìm kiếm diễn ra đầu tiên?",
"options": {
"A": "Xếp hạng",
"B": "Lập chỉ mục",
"C": "Thu thập",
"D": "Kết xuất"
},
"correct_answer": "C",
"explanation": "Trang không được thu thập thì không thể kết xuất, lập chỉ mục hay xếp hạng."
},
{
"id": "5.9",
"question": "Nếu một trang đã có trong chỉ mục nhưng thứ hạng thấp, nguyên nhân thuộc:",
"options": {
"A": "Kỹ thuật ở ba bước đầu",
"B": "Nội dung và uy tín ở bước xếp hạng",
"C": "Tên miền hết hạn",
"D": "Thiếu chứng thư số"
},
"correct_answer": "B",
"explanation": "Chưa khớp ý định tìm kiếm, thiếu chiều sâu, hoặc ít liên kết tham chiếu."
},
{
"id": "5.10",
"question": "Giới hạn của phân khúc theo hành vi là:",
"options": {
"A": "Không dùng được cho cá nhân hoá",
"B": "Với khách hàng hoàn toàn mới thì chưa có dữ liệu – vấn đề khởi động lạnh",
"C": "Dữ liệu phụ thuộc việc khách tự khai",
"D": "Không cập nhật được"
},
"correct_answer": "B",
"explanation": "Khi đó nhân khẩu học và địa lý vẫn là căn cứ duy nhất."
},
{
"id": "5.11",
"question": "Tiêu chí kiểm tra chất lượng một phát biểu định vị là:",
"options": {
"A": "Câu có đủ năm thành phần hay chưa",
"B": "Nếu đối thủ cũng nói được đúng câu đó về họ thì phát biểu chưa đạt",
"C": "Câu có ngắn gọn hay không",
"D": "Câu có nêu giá bán hay không"
},
"correct_answer": "B",
"explanation": "Điểm khác biệt phải chứng minh được và đối thủ khó sao chép."
},
{
"id": "5.12",
"question": "Kênh nào thuộc nhóm kênh sở hữu?",
"options": {
"A": "Quảng cáo tìm kiếm",
"B": "Danh sách thư điện tử của doanh nghiệp",
"C": "Đánh giá của khách hàng trên sàn",
"D": "Bài viết của báo chí"
},
"correct_answer": "B",
"explanation": "Kênh sở hữu là tài sản doanh nghiệp kiểm soát hoàn toàn: website, danh sách thư, ứng dụng."
},
{
"id": "5.13",
"question": "Ở giai đoạn cân nhắc, điều khách hàng tìm kiếm chủ yếu là:",
"options": {
"A": "Thông tin kiến thức nền",
"B": "Bằng chứng giảm rủi ro như đánh giá, chính sách đổi trả, cam kết bảo hành",
"C": "Mã giảm giá",
"D": "Hướng dẫn sử dụng"
},
"correct_answer": "B",
"explanation": "Đây là giai đoạn quyết định thương hiệu nào bị loại khỏi tập lựa chọn."
},
{
"id": "5.14",
"question": "Trong ma trận chọn phân khúc mục tiêu, ô hấp dẫn cao nhưng năng lực thấp là:",
"options": {
"A": "Phân khúc trọng tâm cần tập trung ngân sách",
"B": "Bẫy phổ biến: chi phí cạnh tranh rất cao, nên xây năng lực trước hoặc chọn ngách nhỏ",
"C": "Ô nên loại bỏ ngay",
"D": "Ô nên phục vụ chi phí thấp"
},
"correct_answer": "B",
"explanation": "Phân khúc trông hấp dẫn nên dễ bị thu hút, nhưng tỷ lệ thành công thấp khi năng lực chưa đủ."
},
{
"id": "5.15",
"question": "Khoảng trống nội dung phổ biến nhất của website thương mại điện tử là:",
"options": {
"A": "Lớp ý định giao dịch",
"B": "Lớp ý định so sánh và cân nhắc",
"C": "Lớp ý định điều hướng",
"D": "Lớp ý định thông tin"
},
"correct_answer": "B",
"explanation": "Website thường có trang sản phẩm và bài kiến thức nhưng thiếu nội dung giúp khách chọn giữa các phương án."
},
{
"id": "5.16",
"question": "Đặc tính quyết định của kênh trả phí là:",
"options": {
"A": "Chi phí biên gần bằng không",
"B": "Bật ngân sách có lưu lượng ngay, tắt thì lưu lượng dừng và không tích luỹ tài sản",
"C": "Độ tin cậy cao nhất",
"D": "Không thể đo lường"
},
"correct_answer": "B",
"explanation": "Vì không tích luỹ tài sản, kênh trả phí không nên là kênh duy nhất."
},
{
"id": "5.17",
"question": "Nguyên tắc chọn điểm can thiệp trong phễu là:",
"options": {
"A": "Ưu tiên bước có tỷ lệ rơi phần trăm cao nhất",
"B": "Ưu tiên bước có số người rơi tuyệt đối lớn nhất",
"C": "Ưu tiên bước cuối cùng",
"D": "Ưu tiên bước đầu tiên"
},
"correct_answer": "B",
"explanation": "Giá trị của cải thiện tỷ lệ thuận với số người thực sự đi vào bước đó."
},
{
"id": "5.18",
"question": "Chỉ số phù hợp để đo nội dung ở giai đoạn nhận biết là:",
"options": {
"A": "Tỷ lệ chuyển đổi",
"B": "Lượt tiếp cận và thời gian trên trang",
"C": "Giá trị đơn hàng trung bình",
"D": "Tỷ lệ mua lặp lại"
},
"correct_answer": "B",
"explanation": "Đo nội dung giai đoạn nhận biết bằng tỷ lệ chuyển đổi là sai lệch phổ biến nhất."
},
{
"id": "5.19",
"question": "Năm giai đoạn hành trình khách hàng theo thứ tự là:",
"options": {
"A": "Nhận biết, tìm hiểu, cân nhắc, quyết định, sau mua",
"B": "Tìm hiểu, nhận biết, quyết định, cân nhắc, sau mua",
"C": "Nhận biết, quyết định, cân nhắc, tìm hiểu, sau mua",
"D": "Cân nhắc, nhận biết, tìm hiểu, quyết định, sau mua"
},
"correct_answer": "A",
"explanation": "Hành trình là vòng lặp: giai đoạn sau mua sinh ra nhận biết cho khách hàng mới."
},
{
"id": "5.20",
"question": "Cách xác định ý định tìm kiếm đáng tin cậy nhất là:",
"options": {
"A": "Suy luận từ ngữ nghĩa của từ khoá",
"B": "Gõ truy vấn vào công cụ tìm kiếm và xem loại trang nào đang xếp hạng đầu",
"C": "Hỏi ý kiến đội ngũ nội bộ",
"D": "Dựa vào lượng tìm kiếm hằng tháng"
},
"correct_answer": "B",
"explanation": "Đó là câu trả lời trực tiếp về cách thuật toán hiện hiểu ý định của truy vấn."
},
{
"id": "5.21",
"question": "Thành phần khó nhất khi viết phát biểu định vị là:",
"options": {
"A": "Phân khúc mục tiêu",
"B": "Lợi ích cốt lõi, vì buộc phải chọn một và bỏ các lợi ích khác",
"C": "Loại sản phẩm",
"D": "Tên thương hiệu"
},
"correct_answer": "B",
"explanation": "Liệt kê nhiều lợi ích làm thông điệp loãng và không ai nhớ được."
},
{
"id": "5.22",
"question": "Giai đoạn nào của hành trình có tỷ lệ rơi cao nhất trong hầu hết cửa hàng trực tuyến?",
"options": {
"A": "Nhận biết",
"B": "Tìm hiểu",
"C": "Quyết định",
"D": "Sau mua"
},
"correct_answer": "C",
"explanation": "Nguyên nhân rơi ở giai đoạn quyết định thường thuộc trải nghiệm thanh toán, không thuộc sản phẩm hay giá."
},
{
"id": "5.23",
"question": "Nguyên tắc phối hợp ba loại kênh là:",
"options": {
"A": "Chỉ dùng kênh trả phí để tăng trưởng nhanh",
"B": "Dùng kênh trả phí tạo lưu lượng ban đầu, chuyển thành tài sản trên kênh sở hữu, rồi tạo điều kiện sinh kênh kiếm được",
"C": "Chỉ dùng kênh sở hữu để tiết kiệm",
"D": "Dùng ba kênh độc lập, không liên hệ"
},
"correct_answer": "B",
"explanation": "Cơ sở kinh tế là chi phí biên của kênh sở hữu và kênh kiếm được giảm dần theo thời gian."
},
{
"id": "5.24",
"question": "Truy vấn \"áo sơ mi loại nào tốt\" thuộc loại ý định nào?",
"options": {
"A": "Thông tin",
"B": "Điều hướng",
"C": "So sánh và cân nhắc",
"D": "Giao dịch"
},
"correct_answer": "C",
"explanation": "Trang cần có là bài so sánh, bài đánh giá hoặc danh mục có bộ lọc rõ ràng."
},
{
"id": "5.25",
"question": "Kênh kiếm được có đặc điểm nào?",
"options": {
"A": "Doanh nghiệp kiểm soát hoàn toàn nội dung",
"B": "Độ tin cậy cao nhất trong nhận thức người tiêu dùng nhưng khó kiểm soát nhất",
"C": "Chi phí cố định theo tháng",
"D": "Chỉ gồm quảng cáo mạng xã hội"
},
"correct_answer": "B",
"explanation": "Vì không do doanh nghiệp phát ra nên đáng tin hơn, nhưng cũng không điều khiển được."
}
]
},
{
"section_name": "BUỔI 6 - Quảng cáo số và đo lường hiệu quả",
"questions": [
{
"id": "6.1",
"question": "Tham số theo dõi chiến dịch gắn vào địa chỉ liên kết dùng để:",
"options": {
"A": "Mã hoá địa chỉ",
"B": "Xác định nguồn lưu lượng khi người dùng truy cập",
"C": "Tăng tốc tải trang",
"D": "Chặn lập chỉ mục"
},
"correct_answer": "B",
"explanation": "Không gắn tham số thì lưu lượng từ mạng xã hội và thư điện tử bị gộp vào nhóm truy cập trực tiếp."
},
{
"id": "6.2",
"question": "Đầu tư vào chất lượng trang đích có tác dụng kép nào?",
"options": {
"A": "Tăng tỷ lệ chuyển đổi và giảm chi phí mỗi lượt nhấp phải trả",
"B": "Tăng CPM và giảm CPA",
"C": "Giảm lưu lượng và tăng doanh thu",
"D": "Tăng giá thầu và giảm cạnh tranh"
},
"correct_answer": "A",
"explanation": "Chất lượng trang đích là một thành phần của điểm chất lượng quảng cáo."
},
{
"id": "6.3",
"question": "Yêu cầu tuân thủ quan trọng nhất với marketing người ảnh hưởng là:",
"options": {
"A": "Giới hạn số bài mỗi tháng",
"B": "Công bố rõ quan hệ tài trợ",
"C": "Chỉ hợp tác với người có nhiều người theo dõi",
"D": "Không dùng video"
},
"correct_answer": "B",
"explanation": "Nội dung được trả tiền nhưng trình bày như ý kiến độc lập là hành vi gây nhầm lẫn."
},
{
"id": "6.4",
"question": "Với doanh thu quy kết 60 triệu và chi phí quảng cáo 20 triệu, ROAS bằng:",
"options": {
"A": "0,33",
"B": "3,0",
"C": "30",
"D": "1,5"
},
"correct_answer": "B",
"explanation": "ROAS bằng doanh thu chia chi phí quảng cáo."
},
{
"id": "6.5",
"question": "Thành phần nào là bắt buộc trong một giả thuyết thử nghiệm A/B?",
"options": {
"A": "Tên người thực hiện",
"B": "Thay đổi gì, chỉ số nào thay đổi, và mức thay đổi dự kiến bao nhiêu",
"C": "Ngân sách quảng cáo",
"D": "Số lượng biến thể tối thiểu là ba"
},
"correct_answer": "B",
"explanation": "Đủ ba phần mới kiểm chứng được giả thuyết."
},
{
"id": "6.6",
"question": "Vì sao phải xác định điều kiện dừng trước khi bắt đầu thử nghiệm A/B?",
"options": {
"A": "Để tiết kiệm chi phí",
"B": "Vì nếu dừng khi thấy kết quả mong muốn thì xác suất kết luận sai tăng đáng kể",
"C": "Vì quy định pháp luật yêu cầu",
"D": "Để giảm lưu lượng cần thiết"
},
"correct_answer": "B",
"explanation": "Chênh lệch giữa hai nhóm dao động theo thời gian do ngẫu nhiên."
},
{
"id": "6.7",
"question": "Hệ quả nếu doanh nghiệp chỉ dùng quy kết điểm tiếp xúc cuối để phân bổ ngân sách là:",
"options": {
"A": "Chi phí thu hút giảm dần",
"B": "Ngân sách bị rút khỏi nội dung giai đoạn sớm, dòng khách mới cạn dần và chi phí thu hút tăng",
"C": "Tỷ lệ chuyển đổi tăng liên tục",
"D": "Không có hệ quả nào"
},
"correct_answer": "B",
"explanation": "Đây là sai lệch phân bổ ngân sách phổ biến nhất trong đo lường quảng cáo."
},
{
"id": "6.8",
"question": "Công thức nền để chẩn đoán doanh thu là:",
"options": {
"A": "Doanh thu = lưu lượng x tỷ lệ chuyển đổi x giá trị đơn hàng trung bình",
"B": "Doanh thu = chi phí quảng cáo × ROAS × lợi nhuận gộp",
"C": "Doanh thu = số khách × số năm gắn bó",
"D": "Doanh thu = CPM × số lượt hiển thị"
},
"correct_answer": "A",
"explanation": "Công thức chỉ ra ba đòn bẩy độc lập có thể can thiệp riêng."
},
{
"id": "6.9",
"question": "Đặc điểm của tiếp thị liên kết về mặt tài chính là:",
"options": {
"A": "Chi phí cố định hằng tháng",
"B": "Hoa hồng chỉ phát sinh khi có đơn hàng, nên chi phí gắn trực tiếp với kết quả",
"C": "Phải trả trước toàn bộ",
"D": "Không phát sinh chi phí"
},
"correct_answer": "B",
"explanation": "Điểm cần kiểm soát là chất lượng đối tác quảng bá."
},
{
"id": "6.10",
"question": "Với CPC 2.000 đồng và tỷ lệ chuyển đổi 2%, CPA bằng:",
"options": {
"A": "40.000 đồng",
"B": "100.000 đồng",
"C": "4.000 đồng",
"D": "1.000.000 đồng"
},
"correct_answer": "B",
"explanation": "CPA bằng CPC chia tỷ lệ chuyển đổi: 2.000 chia 0,02 bằng 100.000 đồng."
},
{
"id": "6.11",
"question": "Rủi ro chính khi toàn bộ tài sản người theo dõi nằm trên nền tảng mạng xã hội là:",
"options": {
"A": "Chi phí lưu trữ cao",
"B": "Thay đổi thuật toán hoặc chính sách nền tảng làm sụt độ phủ mà doanh nghiệp không kiểm soát được",
"C": "Không đo được doanh thu",
"D": "Không thể đăng nội dung"
},
"correct_answer": "B",
"explanation": "Đây là lý do phải chuyển lưu lượng thành tài sản trên kênh sở hữu."
},
{
"id": "6.12",
"question": "ROAS đạt 3,0 với tỷ lệ lợi nhuận gộp 30% có nghĩa là:",
"options": {
"A": "Chiến dịch sinh lời tốt",
"B": "Chiến dịch chưa sinh lời vì thấp hơn ngưỡng hoà vốn 3,33",
"C": "Chiến dịch hoà vốn chính xác",
"D": "Không kết luận được"
},
"correct_answer": "B",
"explanation": "Lợi nhuận gộp 18 triệu thấp hơn chi phí quảng cáo 20 triệu, tức lỗ 2 triệu."
},
{
"id": "6.13",
"question": "Với chi phí 20 triệu đồng và 10.000 lượt nhấp, CPC bằng:",
"options": {
"A": "200 đồng",
"B": "2.000 đồng",
"C": "20.000 đồng",
"D": "2 đồng"
},
"correct_answer": "B",
"explanation": "20.000.000 chia 10.000 bằng 2.000 đồng mỗi lượt nhấp."
},
{
"id": "6.14",
"question": "Mô hình quy kết theo điểm tiếp xúc cuối có nhược điểm nào?",
"options": {
"A": "Khó cài đặt",
"B": "Đánh giá thấp vai trò của nội dung giai đoạn sớm",
"C": "Không đo được doanh thu",
"D": "Chỉ dùng được cho quảng cáo hiển thị"
},
"correct_answer": "B",
"explanation": "Toàn bộ doanh thu bị gán cho kênh cuối, còn nội dung tạo nhận biết nhận giá trị bằng không."
},
{
"id": "6.15",
"question": "Khi tính hiệu quả chiến dịch, chi phí nào thường bị bỏ sót?",
"options": {
"A": "Chi phí quảng cáo trả cho nền tảng",
"B": "Thuế nhà thầu phát sinh khi trả cho nhà cung cấp quảng cáo nước ngoài",
"C": "Chi phí thiết kế hình ảnh",
"D": "Chi phí nhân sự vận hành"
},
"correct_answer": "B",
"explanation": "Nhiều doanh nghiệp nhỏ không biết chi phí quảng cáo quốc tế làm phát sinh nghĩa vụ thuế nhà thầu."
},
{
"id": "6.16",
"question": "Vì sao quảng cáo có mức độ liên quan cao có thể thắng vị trí với giá thầu thấp hơn?",
"options": {
"A": "Vì nền tảng ưu tiên doanh nghiệp nhỏ",
"B": "Vì tỷ lệ nhấp dự đoán cao làm doanh thu kỳ vọng của nền tảng lớn hơn",
"C": "Vì quảng cáo đó nộp trước",
"D": "Vì luật quy định như vậy"
},
"correct_answer": "B",
"explanation": "Nền tảng cũng cần giữ chất lượng trải nghiệm để người dùng tiếp tục sử dụng."
},
{
"id": "6.17",
"question": "Loại thư điện tử tự động nào có hiệu quả đo được rõ nhất trong thương mại điện tử?",
"options": {
"A": "Thư chúc mừng sinh nhật",
"B": "Thư nhắc giỏ hàng bị bỏ",
"C": "Thư giới thiệu công ty",
"D": "Thư thông báo tuyển dụng"
},
"correct_answer": "B",
"explanation": "Bốn loại hiệu quả nhất: nhắc giỏ bị bỏ, gợi nhắc mua lại theo chu kỳ, gợi ý bổ trợ sau mua, kích hoạt lại khách lâu không mua."
},
{
"id": "6.18",
"question": "Trong đấu giá quảng cáo, vị trí hiển thị được quyết định bởi:",
"options": {
"A": "Chỉ giá thầu",
"B": "Thứ hạng tổng hợp từ giá thầu và chất lượng dự kiến của quảng cáo",
"C": "Thứ tự nộp quảng cáo",
"D": "Quy mô doanh nghiệp"
},
"correct_answer": "B",
"explanation": "Nền tảng có doanh thu tỷ lệ với lượt nhấp thực tế, không tỷ lệ với giá thầu."
},
{
"id": "6.19",
"question": "Ngưỡng hoà vốn của ROAS với tỷ lệ lợi nhuận gộp 30% là:",
"options": {
"A": "0,3",
"B": "1,3",
"C": "3,33",
"D": "30"
},
"correct_answer": "C",
"explanation": "ROAS hoà vốn bằng 1 chia tỷ lệ lợi nhuận gộp: 1 chia 0,3 xấp xỉ 3,33."
},
{
"id": "6.20",
"question": "Với lưu lượng nhỏ, hạn chế của thử nghiệm A/B là:",
"options": {
"A": "Không thể chia lưu lượng",
"B": "Chênh lệch quan sát được có thể chỉ do ngẫu nhiên, không đủ căn cứ kết luận",
"C": "Không đo được doanh thu",
"D": "Chi phí quá cao"
},
"correct_answer": "B",
"explanation": "Khi đó nên đánh giá trên chất lượng thiết kế thử nghiệm chứ không trên kết quả thắng thua."
},
{
"id": "6.21",
"question": "Thương mại xã hội làm thay đổi cấu trúc phễu như thế nào?",
"options": {
"A": "Không thay đổi gì",
"B": "Toàn bộ hành trình có thể diễn ra trong nền tảng xã hội, nên các bước phễu truyền thống bị gộp lại",
"C": "Làm phễu dài hơn",
"D": "Loại bỏ giai đoạn sau mua"
},
"correct_answer": "B",
"explanation": "Khám phá, tương tác và giao dịch diễn ra trong cùng một môi trường."
},
{
"id": "6.22",
"question": "Công thức tính CPM là:",
"options": {
"A": "Chi phí chia số lượt nhấp",
"B": "Chi phí chia số lượt hiển thị nhân 1000",
"C": "Doanh thu chia chi phí",
"D": "Chi phí chia số chuyển đổi"
},
"correct_answer": "B",
"explanation": "CPM là đơn giá cho mỗi nghìn lượt hiển thị."
},
{
"id": "6.23",
"question": "Quy tắc vận hành khi thử nghiệm để có thể kết luận nguyên nhân là:",
"options": {
"A": "Thay đổi nhiều thứ cùng lúc để tiết kiệm thời gian",
"B": "Mỗi lần chỉ thay đổi một thứ",
"C": "Không cần nhóm đối chứng",
"D": "Chỉ thử trên khách hàng mới"
},
"correct_answer": "B",
"explanation": "Thay đổi đồng thời nhiều thứ thì không biết thứ nào gây ra kết quả."
},
{
"id": "6.24",
"question": "Điều kiện pháp lý bắt buộc khi gửi thư quảng cáo là:",
"options": {
"A": "Chỉ gửi vào giờ hành chính",
"B": "Có sự đồng ý của người nhận và luôn có cơ chế huỷ đăng ký hoạt động được",
"C": "Gửi tối đa một lần mỗi tuần",
"D": "Đính kèm hoá đơn"
},
"correct_answer": "B",
"explanation": "Gửi cho danh sách mua lại từ bên thứ ba là vi phạm nghĩa vụ về sự đồng ý."
},
{
"id": "6.25",
"question": "Nếu tỷ lệ chuyển đổi tăng gấp đôi trong khi CPC không đổi thì CPA:",
"options": {
"A": "Tăng gấp đôi",
"B": "Giảm một nửa",
"C": "Không đổi",
"D": "Tăng bốn lần"
},
"correct_answer": "B",
"explanation": "CPA bằng CPC chia tỷ lệ chuyển đổi nên tỷ lệ nghịch với tỷ lệ chuyển đổi."
}
]
},
{
"section_name": "BUỔI 7 - An toàn và bảo mật trong TMĐT",
"questions": [
{
"id": "7.1",
"question": "Chữ ký số được tạo bằng cách:",
"options": {
"A": "Mã hoá toàn bộ tài liệu bằng khoá riêng tư",
"B": "Băm tài liệu rồi mã hoá giá trị băm bằng khoá riêng tư",
"C": "Mã hoá tài liệu bằng khoá công khai",
"D": "Băm tài liệu rồi gửi kèm"
},
"correct_answer": "B",
"explanation": "Ký trên giá trị băm vì nó ngắn và có độ dài cố định."
},
{
"id": "7.2",
"question": "Giới hạn cần hiểu đúng về chứng thư số của website là:",
"options": {
"A": "Chứng thư chứng minh website bán hàng thật và uy tín",
"B": "Chứng thư chỉ chứng minh quyền kiểm soát tên miền và bảo đảm kết nối được mã hoá",
"C": "Chứng thư thay thế cho chính sách đổi trả",
"D": "Chứng thư bảo đảm tốc độ tải trang"
},
"correct_answer": "B",
"explanation": "Nhiều website lừa đảo vẫn có chứng thư hợp lệ."
},
{
"id": "7.3",
"question": "Tính toàn vẹn có đặc điểm quan trọng nào cần lưu ý?",
"options": {
"A": "Ngăn được mọi hành vi sửa dữ liệu",
"B": "Chỉ phát hiện được việc đã sửa, không ngăn được việc sửa",
"C": "Chỉ áp dụng khi dữ liệu được truyền",
"D": "Tương đương với tính bí mật"
},
"correct_answer": "B",
"explanation": "Hàm băm và mã xác thực thông điệp phát hiện sửa đổi, không chặn sửa đổi."
},
{
"id": "7.4",
"question": "Phát biểu nào về hàm băm là đúng?",
"options": {
"A": "Hàm băm là một dạng mã hoá có thể đảo ngược khi có khoá",
"B": "Hàm băm không đảo ngược được và không có khoá",
"C": "Hàm băm bảo đảm tính bí mật",
"D": "Hàm băm thay thế được chữ ký số"
},
"correct_answer": "B",
"explanation": "Mã hoá đảo ngược được khi có khoá; hàm băm thì không."
},
{
"id": "7.5",
"question": "Hai kỹ thuật bắt buộc khi lưu mật khẩu dưới dạng băm là:",
"options": {
"A": "Nén và mã hoá",
"B": "Thêm chuỗi ngẫu nhiên riêng từng người dùng và dùng thuật toán băm chậm có chủ đích",
"C": "Băm hai lần và lưu bản sao",
"D": "Ký số và đóng dấu thời gian"
},
"correct_answer": "B",
"explanation": "Chuỗi ngẫu nhiên làm hai người cùng mật khẩu có giá trị băm khác nhau; thuật toán chậm làm việc thử hàng loạt tốn kém."
},
{
"id": "7.6",
"question": "Hạ tầng khoá công khai giải bài toán nào mà mật mã thuần túy không giải được?",
"options": {
"A": "Tốc độ mã hoá",
"B": "Làm sao biết một khoá công khai đúng là của chủ thể mình muốn liên lạc",
"C": "Dung lượng lưu trữ khoá",
"D": "Tính khả dụng của hệ thống"
},
"correct_answer": "B",
"explanation": "Không có nó thì kẻ tấn công chen vào giữa và đưa khoá công khai của chính hẳn."
},
{
"id": "7.7",
"question": "Nguyên tắc xác thực nhiều yếu tố dựa trên ba loại bằng chứng nào?",
"options": {
"A": "Điều mình biết, điều mình có, điều mình là",
"B": "Mật khẩu, thẻ từ, chứng thư",
"C": "Tên, địa chỉ, số điện thoại",
"D": "Mã hoá, băm, chữ ký"
},
"correct_answer": "A",
"explanation": "Kết hợp ít nhất hai loại khác nhau mới tăng được mức an toàn thực chất."
},
{
"id": "7.8",
"question": "Rủi ro được cấu thành từ ba yếu tố nào?",
"options": {
"A": "Đe dọa, lỗ hổng, tác động",
"B": "Mã độc, tin tặc, mật khẩu",
"C": "Chi phí, thời gian, nhân sự",
"D": "Mã hoá, sao lưu, giám sát"
},
"correct_answer": "A",
"explanation": "Không thể giảm đe dọa, nên công việc nằm ở giảm lỗ hổng và giảm tác động."
},
{
"id": "7.9",
"question": "Lớp nào trong bề mặt tấn công có nhiều lỗ hổng nhất trong thực tế?",
"options": {
"A": "Lớp người dùng",
"B": "Lớp đường truyền",
"C": "Lớp ứng dụng web",
"D": "Lớp chuỗi cung ứng"
},
"correct_answer": "C",
"explanation": "Đây là phần do doanh nghiệp tự phát triển hoặc tự cấu hình."
},
{
"id": "7.10",
"question": "Tính chất nào của hàm băm cho phép lưu mật khẩu an toàn?",
"options": {
"A": "Tính xác định",
"B": "Tính một chiều",
"C": "Hiệu ứng lan truyền",
"D": "Chống trùng khoá"
},
"correct_answer": "B",
"explanation": "Từ giá trị băm không suy ra được mật khẩu gốc."
},
{
"id": "7.11",
"question": "Thuộc tính nào là đặc thù của hợp đồng điện tử và được bảo đảm chủ yếu bằng chữ ký số?",
"options": {
"A": "Tính khả dụng",
"B": "Tính chống phủ nhận",
"C": "Tính bí mật",
"D": "Tính riêng tư"
},
"correct_answer": "B",
"explanation": "Chỉ người giữ khoá riêng tư mới tạo được chữ ký nên không thể phủ nhận đã ký."
},
{
"id": "7.12",
"question": "Nhóm tác nhân đe dọa nào gây phần lớn sự cố về số lượng?",
"options": {
"A": "Tội phạm có tổ chức",
"B": "Tấn công tự động quét toàn dải địa chỉ tìm lỗ hổng đã công bố",
"C": "Người bên trong tổ chức",
"D": "Đối thủ cạnh tranh"
},
"correct_answer": "B",
"explanation": "Tấn công tự động không chọn mục tiêu, nên giả định doanh nghiệp nhỏ thì không ai để ý là sai."
},
{
"id": "7.13",
"question": "Biện pháp gốc để chống chèn mã truy vấn là:",
"options": {
"A": "Mã hoá cơ sở dữ liệu",
"B": "Dùng câu truy vấn tham số hoá, tách dữ liệu khỏi lệnh",
"C": "Giới hạn số ký tự nhập",
"D": "Ấn thông báo lỗi"
},
"correct_answer": "B",
"explanation": "Lỗ hổng phát sinh khi dữ liệu người dùng được ghép trực tiếp vào câu truy vấn."
},
{
"id": "7.14",
"question": "Biện pháp hiệu quả nhất chống tấn công tự động là:",
"options": {
"A": "Mã hoá cơ sở dữ liệu",
"B": "Cập nhật vá lỗi kịp thời",
"C": "Đổi tên miền",
"D": "Giảm số sản phẩm trên website"
},
"correct_answer": "B",
"explanation": "Tấn công tự động khai thác lỗ hổng đã được công bố công khai."
},
{
"id": "7.15",
"question": "Biện pháp quyết định chống mã độc mã hoá đòi tiền chuộc là:",
"options": {
"A": "Bản sao lưu ngoại tuyến",
"B": "Tường lửa ứng dụng web",
"C": "Xác thực hai yếu tố",
"D": "Mạng phân phối nội dung"
},
"correct_answer": "A",
"explanation": "Bản sao lưu nối mạng cũng bị mã hoá cùng dữ liệu gốc."
},
{
"id": "7.16",
"question": "Một bản sao lưu được coi là hợp lệ khi:",
"options": {
"A": "Tệp sao lưu tồn tại trên máy chủ",
"B": "Lịch sao lưu tự động đã bật",
"C": "Đã thử phục hồi thành công",
"D": "Dung lượng đúng như dự kiến"
},
"correct_answer": "C",
"explanation": "Thử phục hồi còn cho biết thời gian phục hồi thực tế, con số cần cho mục tiêu phục hồi."
},
{
"id": "7.17",
"question": "Bí mật chuyển tiếp nghĩa là:",
"options": {
"A": "Dữ liệu được mã hoá hai lần",
"B": "Kẻ lấy được khoá riêng tư của máy chủ về sau vẫn không giải mã được các phiên đã ghi trước đó",
"C": "Khoá phiên được lưu trên máy chủ",
"D": "Chỉ máy chủ biết nội dung"
},
"correct_answer": "B",
"explanation": "Nhờ khoá phiên là tạm thời và không được lưu."
},
{
"id": "7.18",
"question": "Trong quy trình ứng phó sự cố, việc phải làm trước khi thay đổi hệ thống là:",
"options": {
"A": "Thông báo cho khách hàng",
"B": "Lưu giữ bằng chứng: sao chép nhật ký và tạo ảnh chụp trạng thái",
"C": "Cài lại hệ điều hành",
"D": "Đổi toàn bộ mật khẩu"
},
"correct_answer": "B",
"explanation": "Khởi động lại xoá dữ liệu bộ nhớ nên không biết kẻ tấn công vào bằng đường nào."
},
{
"id": "7.19",
"question": "Mã hoá đối xứng có nhược điểm cốt lõi nào?",
"options": {
"A": "Tốc độ chậm",
"B": "Bài toán trao khoá: hai bên phải có cùng khoá trước khi liên lạc",
"C": "Không phát hiện được sửa đổi",
"D": "Không dùng được cho dữ liệu lớn"
},
"correct_answer": "B",
"explanation": "Gửi khoá qua kênh không an toàn thì kẻ nghe trộm cũng có khoá."
},
{
"id": "7.20",
"question": "Với người bên trong tổ chức, biện pháp nào có tác dụng còn vá lỗi thì không?",
"options": {
"A": "Phân quyền tối thiểu, ghi nhật ký và tách nhiệm vụ",
"B": "Tăng tốc tải trang",
"C": "Dùng mạng phân phối nội dung",
"D": "Mã hoá kênh truyền"
},
"correct_answer": "A",
"explanation": "Người bên trong đã có quyền truy cập hợp pháp nên vá lỗi không giúp gì."
},
{
"id": "7.21",
"question": "Thuộc tính nào KHÔNG được bảo đảm bởi bất kỳ công cụ mật mã nào?",
"options": {
"A": "Tính toàn vẹn",
"B": "Tính xác thực",
"C": "Tính khả dụng",
"D": "Tính chống phủ nhận"
},
"correct_answer": "C",
"explanation": "Tính khả dụng cần dự phòng hạ tầng, sao lưu, chống từ chối dịch vụ – không phải mật mã."
},
{
"id": "7.22",
"question": "Lớp nào trong bề mặt tấn công không thể vá bằng biện pháp kỹ thuật?",
"options": {
"A": "Lớp người dùng",
"B": "Lớp máy chủ",
"C": "Lớp dữ liệu",
"D": "Lớp đường truyền"
},
"correct_answer": "A",
"explanation": "Chỉ giảm rủi ro được bằng đào tạo và bằng thiết kế để một sai sót không gây thiệt hại lớn."
},
{
"id": "7.23",
"question": "Thuộc tính an toàn nào trả lời câu hỏi ai có khả năng đọc được dữ liệu?",
"options": {
"A": "Tính toàn vẹn",
"B": "Tính bí mật",
"C": "Tính xác thực",
"D": "Tính khả dụng"
},
"correct_answer": "B",
"explanation": "Tính bí mật thuộc phạm trù kỹ thuật, giải bằng mã hoá và kiểm soát truy cập."
},
{
"id": "7.24",
"question": "Trong mô hình mật mã lai, mã hoá bất đối xứng được dùng để:",
"options": {
"A": "Mã hoá toàn bộ dữ liệu phiên",
"B": "Thoả thuận khoá phiên",
"C": "Băm mật khẩu",
"D": "Nén dữ liệu"
},
"correct_answer": "B",
"explanation": "Phần chậm chỉ chạy một lần ở đầu phiên với vài trăm byte."
},
{
"id": "7.25",
"question": "Tính riêng tư khác tính bí mật ở điểm nào?",
"options": {
"A": "Tính riêng tư là câu hỏi về quyền và thuộc phạm trù pháp lý, đạo đức",
"B": "Tính riêng tư chỉ áp dụng với dữ liệu thẻ",
"C": "Tính riêng tư được giải bằng mã hoá",
"D": "Hai thuộc tính là một"
},
"correct_answer": "A",
"explanation": "Một hệ thống có thể bảo đảm bí mật rất tốt mà vẫn vi phạm riêng tư."
}
]
},
{
"section_name": "BUỔI 8 - Pháp luật và đạo đức trong TMĐT",
"questions": [
{
"id": "8.1",
"question": "Nguyên tắc không phân biệt đối xử về hình thức trong Luật Giao dịch điện tử nghĩa là:",
"options": {
"A": "Mọi người đều được dùng dịch vụ như nhau",
"B": "Giá trị pháp lý của thông tin không bị phủ nhận chỉ vì nó ở dạng điện tử",
"C": "Không được phân biệt giá theo khách hàng",
"D": "Mọi hợp đồng đều phải điện tử"
},
"correct_answer": "B",
"explanation": "Đây là cơ sở để đơn hàng, thư điện tử, tin nhắn thoả thuận có thể là chứng cứ."
},
{
"id": "8.2",
"question": "Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 có hiệu lực từ:",
"options": {
"A": "01/7/2024",
"B": "01/01/2026",
"C": "01/7/2026",
"D": "01/01/2025"
},
"correct_answer": "B",
"explanation": "Văn bản này nâng quy định về dữ liệu cá nhân từ cấp nghị định lên cấp luật, thay Nghị định 13/2023."
},
{
"id": "8.3",
"question": "Trường dữ liệu nào thuộc cơ sở thực hiện hợp đồng, không cần xin đồng ý riêng?",
"options": {
"A": "Ngày sinh",
"B": "Giới tính",
"C": "Địa chỉ giao hàng",
"D": "Nghề nghiệp"
},
"correct_answer": "C",
"explanation": "Không có địa chỉ thì không giao hàng được; vẫn phải thông báo mục đích và thời gian lưu."
},
{
"id": "8.4",
"question": "Tác động phụ cần lưu ý của việc tăng nghĩa vụ tuân thủ cho nền tảng là:",
"options": {
"A": "Chi phí tuân thủ có tính cố định nên gián tiếp tạo lợi thế cho nền tảng lớn",
"B": "Giảm chất lượng hàng hoá",
"C": "Tăng số lượng người bán ẩn danh",
"D": "Giảm bảo vệ người tiêu dùng"
},
"correct_answer": "A",
"explanation": "Chi phí cố định chiếm tỷ lệ lớn hơn trong doanh thu của nền tảng nhỏ."
},
{
"id": "8.5",
"question": "Mã theo dõi hành vi của bên thứ ba phục vụ quảng cáo phải được nạp khi nào?",
"options": {
"A": "Ngay khi trang mở để thu đủ dữ liệu",
"B": "Chỉ sau khi có sự đồng ý của người dùng",
"C": "Sau khi khách đặt hàng",
"D": "Không cần quan tâm thời điểm"
},
"correct_answer": "B",
"explanation": "Nạp ngay khi trang mở là xử lý dữ liệu trước khi có cơ sở pháp lý."
},
{
"id": "8.6",
"question": "Nguyên tắc tối thiểu hoá dữ liệu có lợi ích kép nào?",
"options": {
"A": "Giảm rủi ro pháp lý và giảm thiệt hại khi bị rò rỉ",
"B": "Giảm chi phí lưu trữ và tăng tốc tải trang",
"C": "Tăng tỷ lệ chuyển đổi và giảm thuế",
"D": "Giảm chi phí quảng cáo và tăng doanh thu"
},
"correct_answer": "A",
"explanation": "Dữ liệu không lưu là dữ liệu không thể bị mất."
},
{
"id": "8.7",
"question": "Điều kiện để hoạt động kiểm thử bảo mật là hợp pháp:",
"options": {
"A": "Có động cơ tốt và không gây thiệt hại",
"B": "Có văn bản cho phép của chủ sở hữu hệ thống, xác định rõ phạm vi và thời gian",
"C": "Chỉ dò tìm mà không khai thác",
"D": "Thông báo sau khi đã thực hiện"
},
"correct_answer": "B",
"explanation": "Năng lực kỹ thuật để làm một việc không tạo ra quyền làm việc đó."
},
{
"id": "8.8",
"question": "Nguyên tắc lựa chọn mức chữ ký trong thực tiễn là:",
"options": {
"A": "Luôn dùng mức cao nhất",
"B": "Mức đầu tư phải tương xứng giá trị và rủi ro của giao dịch",
"C": "Luôn dùng mức thấp nhất để tiết kiệm",
"D": "Theo yêu cầu của khách hàng"
},
"correct_answer": "B",
"explanation": "Đơn bán lẻ giá trị nhỏ không cần chữ ký số công cộng; hợp đồng phân phối hằng năm thì cần."
},
{
"id": "8.9",
"question": "Nghĩa vụ mới quan trọng nhất của nền tảng trung gian theo Luật Thương mại điện tử 2025 là:",
"options": {
"A": "Giảm phí cho người bán nhỏ",
"B": "Định danh người bán, xử lý khiếu nại, gỡ sản phẩm vi phạm và khấu trừ nộp thuế thay",
"C": "Bảo đảm tốc độ tải trang",
"D": "Cung cấp dịch vụ vận chuyển"
},
"correct_answer": "B",
"explanation": "Chuyển từ mô hình chỉ cung cấp hạ tầng sang mô hình có nghĩa vụ giám sát."
},
{
"id": "8.10",
"question": "Vi phạm nào vừa trái pháp luật vừa làm giảm doanh thu?",
"options": {
"A": "Không có chứng thư số",
"B": "Công bố phí vận chuyển muộn ở bước thanh toán",
"C": "Không có chương trình tích điểm",
"D": "Không dùng mạng phân phối nội dung"
},
"correct_answer": "B",
"explanation": "Vi phạm quyền được thông tin và đồng thời là nguyên nhân bỏ giỏ hàng số một."
},
{
"id": "8.11",
"question": "Logic chính sách đằng sau việc đặt nghĩa vụ giám sát lên nền tảng là:",
"options": {
"A": "Nền tảng có nhiều tiền hơn người bán",
"B": "Chuyển nghĩa vụ tới nơi có năng lực thực thi: nền tảng có dữ liệu, công cụ phát hiện và quyền chế tài",
"C": "Người bán không có nghĩa vụ gì",
"D": "Để giảm số lượng nền tảng"
},
"correct_answer": "B",
"explanation": "Cơ quan quản lý không thể giám sát hàng triệu người bán nhỏ."
},
{
"id": "8.12",
"question": "Ba câu hỏi kiểm tra đạo đức nghề nghiệp gồm:",
"options": {
"A": "Công khai, đổi vai, bền vững",
"B": "Rẻ, nhanh, tốt",
"C": "Hợp pháp, hợp lệ, hợp lý",
"D": "An toàn, tiện lợi, chi phí thấp"
},
"correct_answer": "A",
"explanation": "Sẵn sàng công bố cho khách biết? Chấp nhận được nếu mình là khách? Nếu mọi doanh nghiệp đều làm thì thị trường tốt hơn hay xấu đi?"
},
{
"id": "8.13",
"question": "Loại thuế nào hay bị doanh nghiệp nhỏ bỏ sót khi chạy quảng cáo trên nền tảng nước ngoài?",
"options": {
"A": "Thuế giá trị gia tăng",
"B": "Thuế thu nhập doanh nghiệp",
"C": "Thuế nhà thầu",
"D": "Thuế tiêu thụ đặc biệt"
},
"correct_answer": "C",
"explanation": "Chi phí trả cho nhà cung cấp nước ngoài làm phát sinh nghĩa vụ thuế nhà thầu."
},
{
"id": "8.14",
"question": "Loại chữ ký nào có giá trị tương đương chữ ký tay và con dấu?",
"options": {
"A": "Ảnh chữ ký chèn vào tệp",
"B": "Chữ ký số tự phát hành nội bộ",
"C": "Chữ ký số công cộng do tổ chức chứng thực đã được cấp phép phát hành",
"D": "Tên gõ ở cuối thư điện tử"
},
"correct_answer": "C",
"explanation": "Cần đủ hai điều kiện: yêu cầu kỹ thuật và tổ chức chứng thực đã được cấp phép."
},
{
"id": "8.15",
"question": "Nâng giá gốc để tạo ảo giác giảm giá sâu là hành vi:",
"options": {
"A": "Được phép nếu ghi rõ điều kiện",
"B": "Cung cấp thông tin không chính xác về giá",
"C": "Chỉ bị xử lý khi khách khiếu nại",
"D": "Thuộc quyền tự do định giá"
},
"correct_answer": "B",
"explanation": "Cách làm đúng: giá gốc phải là giá đã thực sự bán trong một khoảng thời gian xác định trước đó."
},
{
"id": "8.16",
"question": "Yêu cầu về hình thức của thông báo theo nguyên tắc minh bạch là:",
"options": {
"A": "Phải có xác nhận của công chứng",
"B": "Ngôn ngữ dễ hiểu; chính sách dài và dùng thuật ngữ pháp lý phức tạp không đáp ứng",
"C": "Phải bằng hai ngôn ngữ",
"D": "Phải in ra giấy"
},
"correct_answer": "B",
"explanation": "Đây là yêu cầu pháp lý, không chỉ là khuyến nghị về cách viết."
},
{
"id": "8.17",
"question": "Luật An ninh mạng số 116/2025/QH15 thay thế những văn bản nào?",
"options": {
"A": "Chỉ Luật An ninh mạng 2018",
"B": "Cả Luật An toàn thông tin mạng 2015 và Luật An ninh mạng 2018",
"C": "Chỉ Luật An toàn thông tin mạng 2015",
"D": "Nghị định 52/2013"
},
"correct_answer": "B",
"explanation": "Hợp nhất hai khung quy định vốn có phạm vi chồng lấn; hiệu lực từ 01/7/2026."
},
{
"id": "8.18",
"question": "Văn bản nào là đạo luật chuyên ngành đầu tiên về thương mại điện tử của Việt Nam?",
"options": {
"A": "Luật Giao dịch điện tử số 20/2023/QH15",
"B": "Luật Thương mại điện tử số 122/2025/QH15",
"C": "Nghị định 52/2013/NĐ-CP",
"D": "Luật Bảo vệ quyền lợi người tiêu dùng số 19/2023/QH15"
},
"correct_answer": "B",
"explanation": "Hiệu lực từ 01/7/2026; trước đó lĩnh vực này chỉ được điều chỉnh ở cấp nghị định."
},
{
"id": "8.19",
"question": "Hạn chế của chữ ký số tự phát hành nội bộ là:",
"options": {
"A": "Không phát hiện được sửa đổi tài liệu",
"B": "Bên nhận phải tự chứng minh chuỗi tin cậy khi có tranh chấp",
"C": "Không chứng minh được người ký giữ khoá riêng tư",
"D": "Không dùng được cho tài liệu điện tử"
},
"correct_answer": "B",
"explanation": "Loại này có giá trị kỹ thuật thật nhưng thiếu tổ chức chứng thực được cấp phép đứng sau."
},
{
"id": "8.20",
"question": "Hành vi nào thuộc nhóm thiết kế gây nhầm lẫn?",
"options": {
"A": "Hiển thị đủ phí tại trang sản phẩm",
"B": "Đánh dấu sẵn ô đồng ý nhận quảng cáo và làm mờ nút từ chối",
"C": "Cho thanh toán không cần tài khoản",
"D": "Công bố chính sách đổi trả"
},
"correct_answer": "B",
"explanation": "Các kỹ thuật này làm giảm quyền tự chủ quyết định của người mua."
},
{
"id": "8.21",
"question": "Rủi ro của việc người bán nhỏ không xuất hoá đơn để giảm giá cạnh tranh là:",
"options": {
"A": "Chỉ bị nhắc nhở",
"B": "Khi bị truy thu thì bị tính trên toàn bộ doanh thu vì không chứng minh được chi phí đầu vào",
"C": "Không có rủi ro nào",
"D": "Chỉ ảnh hưởng tới uy tín"
},
"correct_answer": "B",
"explanation": "Không có hoá đơn đầu vào thì không có căn cứ trừ chi phí."
},
{
"id": "8.22",
"question": "Đặc điểm nào của nghĩa vụ thuế trong thương mại điện tử khác kinh doanh truyền thống?",
"options": {
"A": "Thuế suất thấp hơn",
"B": "Mọi giao dịch để lại dấu vết, cơ quan thuế đối chiếu được dữ liệu nền tảng, thanh toán và vận chuyển",
"C": "Không phải xuất hoá đơn",
"D": "Nộp thuế theo năm"
},
"correct_answer": "B",
"explanation": "Giả định bán hàng trực tuyến khó bị phát hiện không còn đúng."
},
{
"id": "8.23",
"question": "Nguyên tắc nào trong sáu nguyên tắc bảo vệ dữ liệu cá nhân bị vi phạm nhiều nhất?",
"options": {
"A": "Hợp pháp",
"B": "Minh bạch",
"C": "Giới hạn mục đích",
"D": "An ninh"
},
"correct_answer": "C",
"explanation": "Dữ liệu thu cho mục đích giao hàng được dùng cho marketing hoặc chia sẻ với đối tác mà không thông báo."
},
{
"id": "8.24",
"question": "Quyền nào của người tiêu dùng là cốt lõi nhất trong thương mại điện tử?",
"options": {
"A": "Quyền được thông tin",
"B": "Quyền tham gia xây dựng chính sách",
"C": "Quyền được tư vấn",
"D": "Quyền khiếu nại"
},
"correct_answer": "A",
"explanation": "Trên môi trường trực tuyến, khách không chạm được sản phẩm nên phụ thuộc hoàn toàn thông tin công bố."
},
{
"id": "8.25",
"question": "Việc gộp ô đồng ý nhận quảng cáo vào ô đồng ý điều khoản mua hàng là:",
"options": {
"A": "Cách làm hợp lệ và tiện lợi",
"B": "Vi phạm, vì người mua không thể mua mà không đồng ý nhận quảng cáo",
"C": "Chỉ vi phạm khi khách khiếu nại",
"D": "Được phép nếu ghi rõ"
},
"correct_answer": "B",
"explanation": "Sự đồng ý phải cụ thể cho từng mục đích và phải là hành vi chủ động."
}
]
}
]
}