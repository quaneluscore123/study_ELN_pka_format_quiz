// Ghi nhớ nhanh + thẻ "Ví dụ tự luyện" — do Claude soạn theo đề cương
window.NOTES = `
<div class="card"><h2>🧠 6V — mỗi chữ một ý</h2><table>
<tr><th>V</th><th>Ý nghĩa</th><th>Dấu hiệu trong đề</th></tr>
<tr><td>Volume</td><td>Khối lượng lớn</td><td>“hàng triệu, petabyte” → chi phí, mở rộng</td></tr>
<tr><td>Velocity</td><td>Tốc độ sinh ra và xử lý</td><td>“mỗi giây, real-time, liên tục, xe tự lái”</td></tr>
<tr><td>Variety</td><td>Nhiều loại, định dạng</td><td>“ảnh + văn bản + cảm biến” → khó tích hợp</td></tr>
<tr><td>Veracity</td><td>Độ tin cậy, chất lượng</td><td>“thiếu, sai, đánh giá ảo”</td></tr>
<tr><td>Valence</td><td>Mức độ kết nối</td><td>“đồ thị dày đặc, liên kết”</td></tr>
<tr><td>Value</td><td>Giá trị mang lại</td><td>kết hợp dữ liệu → hiểu biết mới</td></tr></table>
<p style="font-size:14px">3 nguồn: <b>Máy</b> (IoT, log, GPS, camera) · <b>Tổ chức</b> (giao dịch, hồ sơ) · <b>Con người</b> (bài đăng, đánh giá, email) — khó nhất là con người vì phi cấu trúc.<br>
Cấu trúc: bảng SQL · <b>Bán cấu trúc</b>: JSON, XML · <b>Phi cấu trúc</b>: email, PDF, ảnh, video.<br>
5P: People · Purpose/Problem · Process · Platforms · Programmability/Performance (KHÔNG có Profit, Perception).</p></div>

<div class="card"><h2>📏 Đổi đơn vị (đề dùng 1.024)</h2><table>
<tr><th>Đơn vị</th><th>Byte (thập phân)</th><th>Mẹo</th></tr>
<tr><td>KB · MB · GB</td><td>10³ · 10⁶ · 10⁹</td><td>1 GB = 1.024 MB</td></tr>
<tr><td>TB · PB · EB</td><td>10¹² · 10¹⁵ · 10¹⁸</td><td>5 TB = 5.120 GB ≈ 5.120.000 MB</td></tr></table></div>

<div class="card"><h2>⚖️ Các cặp dễ nhầm</h2><table>
<tr><th>Cặp</th><th>Bên trái</th><th>Bên phải</th></tr>
<tr><td>ACID vs BASE</td><td>Nhất quán NGAY · SQL · ngân hàng</td><td>Basically Available, Soft state, Eventual consistency · NoSQL · mạng xã hội</td></tr>
<tr><td>A · C · I · D</td><td>A: tất cả hoặc không · C: luôn hợp lệ</td><td>I: đồng thời không đụng nhau · D: đã commit thì không mất</td></tr>
<tr><td>CAP</td><td>Ngân hàng → <b>CP</b> (thà chờ còn hơn sai)</td><td>Mạng xã hội → <b>AP</b> (luôn phản hồi, đồng bộ sau)</td></tr>
<tr><td>Schema-on-write vs read</td><td>Kiểm tra khi GHI · Warehouse, SQL · truy vấn nhanh</td><td>Gán khi ĐỌC · Data Lake · linh hoạt, truy vấn chậm hơn</td></tr>
<tr><td>Data Warehouse vs Lake</td><td>Đã làm sạch, có cấu trúc → báo cáo BI</td><td>Dữ liệu thô mọi loại (IoT, log) → phân tích sau</td></tr>
<tr><td>ETL vs ELT</td><td>Biến đổi rồi mới nạp</td><td>Nạp thô trước, biến đổi trong hệ đích</td></tr>
<tr><td>RDD vs DataFrame</td><td>Cấp thấp, kiểm soát chi tiết, không có lược đồ</td><td>Có lược đồ (cột), được tối ưu, dùng SQL</td></tr>
<tr><td>Transformation vs Action</td><td>map, filter, flatMap, select (lười)</td><td>collect, count, show, take (chạy thật)</td></tr>
<tr><td>Batch vs Stream</td><td>Theo lịch, độ trễ cao, dễ debug (đơn hàng mỗi đêm)</td><td>Tức thì (gian lận, camera) · Kafka, Structured Streaming</td></tr>
<tr><td>WHERE vs HAVING</td><td>Lọc DÒNG trước GROUP BY</td><td>Lọc NHÓM sau GROUP BY (COUNT, AVG…)</td></tr>
<tr><td>JOIN vs UNION vs Subsetting</td><td>JOIN: ghép NGANG theo khoá</td><td>UNION: chồng DỌC, bỏ trùng · Subsetting: lọc lấy một phần</td></tr>
<tr><td>find vs findOne</td><td>Tất cả document khớp</td><td>Chỉ document đầu tiên</td></tr>
<tr><td>dropna / fillna / drop_duplicates</td><td>Bỏ dòng thiếu / điền giá trị thiếu</td><td>Bỏ dòng trùng</td></tr>
<tr><td>CREATE vs MERGE (Cypher)</td><td>Luôn tạo mới</td><td>Có rồi thì dùng, chưa có mới tạo</td></tr>
<tr><td>Liên thông mạnh vs yếu</td><td>Đi được hai chiều giữa mọi cặp (đồ thị đầy đủ)</td><td>Chỉ liên thông khi bỏ hướng (follow một chiều)</td></tr>
<tr><td>Phân loại vs Phân cụm</td><td>Có nhãn: vỡ nợ, rời bỏ (cây quyết định, KNN)</td><td>Không nhãn: phân khúc khách (K-means)</td></tr></table></div>

<div class="card"><h2>🗄️ Chọn CSDL theo tình huống</h2><table>
<tr><th>Tình huống</th><th>Chọn</th></tr>
<tr><td>Phiên đăng nhập, cache, giỏ hàng (đọc ghi cực nhanh theo khoá)</td><td>Key-Value — <b>Redis</b> (string, list, set, sorted set, hash)</td></tr>
<tr><td>JSON linh hoạt, bài báo có cấu trúc khác nhau</td><td>Document — <b>MongoDB</b></td></tr>
<tr><td>Chuỗi thời gian, cần khả dụng cao, chịu lỗi</td><td>Column-family — <b>Cassandra</b></td></tr>
<tr><td>Quan hệ bạn bè, lượt thích</td><td>Graph — <b>Neo4j</b></td></tr>
<tr><td>Công cụ tìm kiếm sản phẩm</td><td><b>Solr</b> / Elasticsearch</td></tr>
<tr><td>Giao dịch cần ACID</td><td>SQL — MySQL, PostgreSQL, Oracle</td></tr></table></div>

<div class="card"><h2>⚙️ Hadoop & Spark</h2><table>
<tr><th>Thành phần</th><th>Vai trò</th></tr>
<tr><td>HDFS</td><td>Lưu phân tán, chia khối, sao chép 3 bản → chịu lỗi</td></tr>
<tr><td>NameNode / DataNode</td><td>NameNode = mục lục (metadata) · DataNode = chứa khối thật</td></tr>
<tr><td>YARN</td><td>Quản lý tài nguyên (CPU/RAM) cho các job</td></tr>
<tr><td>MapReduce</td><td>Map (từ,1) → Shuffle&amp;Sort (từ,[1,1]) → Reduce (từ,2) · theo lô</td></tr>
<tr><td>Spark</td><td>Trong RAM → nhanh · batch + stream</td></tr>
<tr><td>Spark SQL / MLlib / GraphX</td><td>Dữ liệu có cấu trúc / học máy / đồ thị</td></tr>
<tr><td>Spark Streaming / Structured Streaming</td><td>Micro-batch (DStream) / real-time</td></tr>
<tr><td>Lambda</td><td>Batch + Speed + Serving · nhược điểm: tốn chi phí vì phải duy trì 2 luồng</td></tr></table></div>

<div class="card"><h2>📈 Học máy & thuật toán</h2><table>
<tr><td>K-means</td><td>Gom thành K cụm</td></tr><tr><td>KNN</td><td>Phân loại theo khoảng cách tới K hàng xóm</td></tr>
<tr><td>TF-IDF</td><td>Biến văn bản thành vector</td></tr><tr><td>PCA</td><td>Giảm số chiều, giữ thông tin</td></tr>
<tr><td>Confusion matrix</td><td>Đánh giá mô hình phân loại</td></tr><tr><td>Cross-validation</td><td>Đánh giá trên nhiều phần dữ liệu, giảm overfitting</td></tr>
<tr><td>Imputation</td><td>Điền giá trị thiếu</td></tr><tr><td>Binary search</td><td>Dữ liệu ĐÃ SẮP XẾP, O(log n)</td></tr>
<tr><td>Dijkstra</td><td>Đường ngắn nhất, định tuyến mạng</td></tr><tr><td>Ma trận kề</td><td>Ô (i, j) ≠ 0 → có cạnh · giá trị = trọng số</td></tr></table></div>

<div class="card"><h2>💡 Mẹo làm bài</h2><ul style="margin:0;padding-left:20px;font-size:14px">
<li>Phát biểu có “always / never / guaranteed / eliminates all” → thường SAI.</li>
<li>Đọc kỹ NOT, EXCEPT; câu “select all” phải chọn ĐỦ mới tính đúng.</li>
<li>Tên ứng dụng không quyết định đáp án — xét yêu cầu (nhanh? quan hệ? linh hoạt?).</li>
<li>Một dấu hiệu bất thường chưa đủ để kết luận gian lận.</li></ul></div>`;

window.CARDS = [
[1,"Một hệ thống nhận nhiều định dạng dữ liệu, cập nhật liên tục nhưng có bản ghi không đáng tin cậy. Xác định các đặc trưng V liên quan.",["Nhiều định dạng → <b>Variety</b>","Cập nhật liên tục → <b>Velocity</b>","Bản ghi không đáng tin → <b>Veracity</b>","(Nếu dữ liệu nhiều → thêm Volume)"]],
[2,"Hai nguồn có cùng mã giao dịch nhưng khác số tiền. Nêu các kiểm tra chất lượng cần làm trước khi tích hợp.",["Kiểm tra <b>trùng lặp</b>: có phải cùng một giao dịch ghi hai lần?","Kiểm tra <b>đơn vị, tiền tệ</b>, phí, làm tròn","So <b>thời gian</b> ghi nhận (bản nào mới hơn?)","Đánh giá <b>độ tin cậy nguồn</b> → đặt quy tắc ưu tiên","Ghi log lại, <b>không vội kết luận gian lận</b>"]],
[3,"Chọn mô hình lưu trữ cho phiên đăng nhập, bài viết JSON và quan hệ bạn bè.",["Phiên đăng nhập → <b>Key-Value</b> (Redis): tra theo khoá, cực nhanh","Bài viết JSON → <b>Document</b> (MongoDB): cấu trúc linh hoạt","Quan hệ bạn bè → <b>Graph</b> (Neo4j): duyệt quan hệ hiệu quả","Tiêu chí: kiểu truy cập, cấu trúc dữ liệu, mức độ quan hệ"]],
[4,"Khi mất kết nối giữa các máy chủ, hệ thống nên phản hồi ngay hay chờ dữ liệu nhất quán?",["Theo CAP: khi có phân vùng (P) phải chọn C hoặc A","Ngân hàng, thanh toán → <b>CP</b>: chờ, từ chối còn hơn sai số dư","Mạng xã hội, giỏ hàng → <b>AP</b>: phản hồi ngay, đồng bộ sau (eventual consistency)"]],
[5,"Mô tả đầu ra từng giai đoạn MapReduce để đếm từ trong hai dòng “data spark” và “data lake”.",["<b>Map</b>: (data,1) (spark,1) (data,1) (lake,1)","<b>Shuffle & Sort</b>: (data,[1,1]) (lake,[1]) (spark,[1])","<b>Reduce</b>: (data,2) (lake,1) (spark,1)"]],
[6,"Đọc df.select(\"userid\", \"teamlevel\").filter(\"teamlevel > 2\").show(3).",["<b>Cột</b>: userid, teamlevel (select)","<b>Điều kiện lọc dòng</b>: teamlevel > 2 (filter)","<b>Hiển thị</b>: tối đa 3 dòng (show(3) là action)"]],
[7,"Với students(student_id, major, grade), viết truy vấn tính điểm trung bình theo ngành, chỉ giữ ngành có hơn 10 sinh viên.",["<code>SELECT major, AVG(grade) AS avg_grade</code>","<code>FROM students</code>","<code>GROUP BY major</code>","<code>HAVING COUNT(*) > 10;</code>","Lọc nhóm → HAVING (không dùng WHERE)"]],
[8,"Đọc sales.csv, xem 7 dòng đầu, loại dòng trùng và tính tổng cùng trung bình của cột revenue.",["<code>import pandas as pd</code>","<code>df = pd.read_csv('sales.csv')</code>","<code>df.head(7)</code>","<code>df = df.drop_duplicates()</code>","<code>df['revenue'].sum(); df['revenue'].mean()</code>"]],
[9,"Viết Cypher tìm người dùng có username “linh”, cập nhật email, rồi mô tả mẫu truy vấn tìm một tam giác trong mạng bạn bè.",["<code>MATCH (u:User {username:'linh'}) SET u.email='linh@mail.com' RETURN u</code>","Tam giác: <code>MATCH (a)-[:FRIEND]-(b)-[:FRIEND]-(c)-[:FRIEND]-(a) RETURN a,b,c</code>","Ý tưởng: 3 nút, 3 cạnh, quay về nút đầu"]],
[10,"Cửa hàng muốn chia khách hàng thành nhóm và dự đoán ai sẽ rời bỏ dịch vụ. Phân biệt hai dạng bài toán; nêu cách đánh giá mô hình phân loại.",["Chia nhóm → <b>phân cụm</b> (K-means, không có nhãn)","Dự đoán rời bỏ → <b>phân loại</b> (có nhãn có/không: cây quyết định, KNN)","Đánh giá: <b>confusion matrix</b> (accuracy, precision, recall) + <b>cross-validation</b>"]],
[11,"Một Job hằng đêm có một task thỉnh thoảng lỗi. Đề xuất phạm vi retry và cách hạn chế chạy lại phần đã thành công.",["Đặt <b>retry ở mức task</b> (vd 2–3 lần, có khoảng chờ), không retry cả Job","Dùng <b>repair run</b>: chỉ chạy lại task lỗi và các task phía sau","Lưu kết quả trung gian để task sau dùng lại","Bật cảnh báo khi hết số lần retry"]]
];
