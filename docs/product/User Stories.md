# **BẢN ĐẶC TẢ USER STORIES TOÀN DIỆN \- HỆ THỐNG QUẢN LÝ THƯ VIỆN (LMS)**

Tài liệu này đặc tả chi tiết các Câu chuyện người dùng (User Stories) phục vụ cho dự án **Library Management Web App**. Tài liệu này đồng bộ ![][image1] với tài liệu yêu cầu sản phẩm (PRD v3.0) và được thiết kế tối ưu để đội QC chuyển đổi trực tiếp thành kịch bản kiểm thử tự động (Automation Test Cases).

## **DANH SÁCH PERSONAS (VAI TRÒ NGƯỜI DÙNG)**

| Persona | Tên vai trò | Mô tả | Quyền hạn trên hệ thống |
| :---- | :---- | :---- | :---- |
| **USR-01** | **Khách truy cập** | Người dùng đã đăng nhập Microsoft nhưng chưa đăng nhập ứng dụng lớp 2\. | Chỉ được phép nhìn thấy màn hình Đăng nhập & Đăng ký lớp 2\. |
| **USR-02** | **Độc giả (Patron)** | Nhân viên tổ chức sử dụng thư viện để tra cứu và mượn sách. | Đăng ký tài khoản, tra cứu sách, gửi yêu cầu mượn, theo dõi lịch sử mượn trả cá nhân. |
| **USR-03** | **Thủ thư (Librarian)** | Người vận hành và quản lý hoạt động vật lý của thư viện. | Toàn quyền quản lý sách, phê duyệt/từ chối yêu cầu mượn, xử lý trả sách và thu phí phạt trễ hạn. |

## **MỤC LỤC USER STORIES MAP**

┌────────────────────────────────────────────────────────────────────────────────────────┐  
│                               USER STORIES MAP (LMS)                                   │  
├──────────────────────────┬──────────────────────────┬──────────────────────────────────┤  
│ MODULE AUTHENTICATION    │ MODULE BOOK CATALOG      │ MODULE WORKFLOWS                 │  
├──────────────────────────┼──────────────────────────┼──────────────────────────────────┤  
│ ├─ US-01: Đăng nhập      │ ├─ US-04: Tra cứu        │ ├─ US-06: Đăng ký mượn sách      │  
│ ├─ US-02: Route Guard    │ ├─ US-05: Lọc & Phân trang│ ├─ US-08: Duyệt yêu cầu mượn     │  
│ ├─ US-03: Đăng ký độc giả│                          │ ├─ US-10: Nhận trả sách & Phạt   │  
└──────────────────────────┴──────────────────────────┴──────────────────────────────────┘

## **MODULE 1: ĐĂNG NHẬP & BẢO VỆ PHIÊN LÀM VIỆC (AUTHENTICATION & SESSION)**

### **US-01: Đăng nhập vào ứng dụng lớp 2**

* **Mã định danh:** US-AUTH-01  
* **Phát biểu:As a** Người dùng đã đăng nhập Microsoft,  
  **I want to** nhập Email và Mật khẩu cá nhân tại màn hình đăng nhập lớp 2,  
  **So that** hệ thống có thể xác thực danh tính nghiệp vụ của tôi và cấp quyền truy cập các tính năng tương ứng (Thủ thư/Độc giả).

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* Input email phải khớp định dạng RegEx: ^\[a-zA-Z0-9.\_%+-\]+@\[a-zA-Z0-9.-\]+\\.\[a-zA-Z\]{2,}$.  
* Input mật khẩu phải được che đi dưới dạng ký tự chấm tròn mặc định. Hỗ trợ nút toggle hiển thị mật khẩu dạng clear-text.  
* Nút "Đăng nhập" phải hiển thị trạng thái disabled khi một trong hai trường email hoặc mật khẩu bị bỏ trống.  
* Nút "Đăng nhập" phải hiển thị trạng thái loading spinner và chặn click trùng lặp khi tiến trình gọi API Dataverse đang chạy.

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 1.1: Đăng nhập thành công với vai trò Độc giả (Patron)**  
  * **Given:** Ứng dụng đã được khởi chạy trong môi trường Power Apps. Người dùng chưa có phiên làm việc hợp lệ trong sessionStorage và đang ở màn hình Đăng nhập lớp 2\. Tài khoản patron@gmail.com tồn tại hoạt động trong bảng cr\_AppCredential với mật khẩu băm tương khớp PatronPass2026\!.  
  * **When:** Người dùng nhập patron@gmail.com vào ô Email, nhập PatronPass2026\! vào ô Mật khẩu và nhấn nút "Đăng nhập".  
  * **Then:**  
    1. Hệ thống thực hiện mã hóa và kiểm tra thông qua Custom API cr\_ValidateAppCredentials.  
    2. API trả về mã thành công kèm thông tin liên kết độc giả.  
    3. Hệ thống tạo khóa lưu trữ app\_user\_session trong sessionStorage lưu: { "isAuthenticated": true, "email": "patron@gmail.com", "role": "Patron", "displayName": "Nguyễn Độc Giả" }.  
    4. Màn hình đăng nhập đóng lại, người dùng được điều hướng tới trang Tra cứu sách (/catalog) và hiển thị thông điệp chào mừng "Xin chào, Nguyễn Độc Giả".  
* **AC 1.2: Đăng nhập thất bại do sai thông tin**  
  * **Given:** Người dùng đang ở màn hình Đăng nhập lớp 2\.  
  * **When:** Người dùng nhập Email patron@gmail.com, nhập mật khẩu sai là WrongPassword\! và nhấn "Đăng nhập".  
  * **Then:**  
    1. Hệ thống gửi yêu cầu xác thực và nhận phản hồi lỗi 401 Unauthorized.  
    2. Nút "Đăng nhập" kết thúc trạng thái loading.  
    3. Hiển thị thông báo lỗi màu đỏ ngay phía trên form: *"Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại."*  
    4. Trường nhập Mật khẩu tự động xóa trắng dữ liệu cũ.  
* **AC 1.3: Chặn đăng nhập đối với tài khoản bị khóa**  
  * **Given:** Người dùng đang ở màn hình Đăng nhập lớp 2\. Tài khoản blocked@gmail.com có trường cr\_isactive bằng False.  
  * **When:** Người dùng nhập Email blocked@gmail.com kèm mật khẩu chính xác và bấm "Đăng nhập".  
  * **Then:**  
    1. Hệ thống trả về mã lỗi 403 Forbidden kèm mã lỗi nghiệp vụ ACCOUNT\_LOCKED.  
    2. Hiển thị thông báo cảnh báo màu đỏ: *"Tài khoản của bạn đã bị khóa. Vui lòng liên hệ thủ thư."*

### **US-02: Tự động phục hồi phiên làm việc và Bảo vệ tuyến đường (Route Guarding)**

* **Mã định danh:** US-AUTH-02  
* **Phát biểu:As an** Độc giả hoặc Thủ thư đã đăng nhập,  
  **I want to** hệ thống tự động nhận diện và bảo vệ phiên làm việc của tôi khi tải lại trang hoặc cố tình truy cập URL bất hợp lệ,  
  **So that** thông tin tài khoản của tôi không bị rò rỉ và tôi không phải đăng nhập lại nhiều lần khi mạng chập chờn.

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* Nếu biến trạng thái đăng nhập isAuthenticated trong ứng dụng React bằng False, mọi nỗ lực thay đổi đường dẫn URL trên thanh địa chỉ trình duyệt để truy cập trang chức năng nghiệp vụ đều phải bị từ chối.  
* Ứng dụng phải đọc trực tiếp dữ liệu từ sessionStorage để khôi phục phiên đăng nhập khi người dùng nhấn phím F5 làm mới trình duyệt.

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 2.1: Tự động khôi phục phiên làm việc sau khi Refresh (Page Refresh)**  
  * **Given:** Độc giả "Nguyễn Độc Giả" đã đăng nhập lớp 2 thành công và đang dừng ở màn hình chi tiết sách. sessionStorage đang lưu khóa app\_user\_session hợp lệ.  
  * **When:** Người dùng nhấn nút F5 để tải lại toàn bộ trang web.  
  * **Then:**  
    1. Ứng dụng React khởi chạy lại từ đầu.  
    2. Tiến trình khởi động tiến hành đọc khóa app\_user\_session từ sessionStorage.  
    3. Trạng thái ứng dụng được thiết lập isAuthenticated \= true với các thông tin phiên khôi phục nguyên vẹn.  
    4. Ứng dụng đưa người dùng vào thẳng màn hình trang chủ mà không hiển thị màn hình đăng nhập lớp 2\.  
* **AC 2.2: Chặn truy cập trái phép bằng cách chỉnh sửa URL (Route Guard)**  
  * **Given:** Khách truy cập chưa thực hiện đăng nhập lớp 2\.  
  * **When:** Người dùng cố tình gõ địa chỉ trực tiếp hoặc chuyển hướng sang /librarian-dashboard trên thanh địa chỉ của trình duyệt.  
  * **Then:**  
    1. Bộ giám sát định tuyến (Route Guard) của React phát hiện trạng thái isAuthenticated \= false.  
    2. Hệ thống hủy bỏ yêu cầu điều hướng sang /librarian-dashboard.  
    3. Người dùng bị đẩy ngược lại màn hình đăng nhập lớp 2 /login ngay lập tức.  
    4. Không có bất kỳ dữ liệu nghiệp vụ nào của Thủ thư được tải lên trình duyệt.

## **MODULE 2: ĐĂNG KÝ ĐỘC GIẢ MỚI (SELF-REGISTRATION)**

### **US-03: Đăng ký tài khoản độc giả mới**

* **Mã định danh:** US-REG-01  
* **Phát biểu:As a** Độc giả chưa có tài khoản,  
  **I want to** tự đăng ký thông tin cá nhân kèm mật khẩu riêng trực tiếp trên ứng dụng,  
  **So that** tôi có tài khoản cá nhân để tìm kiếm và đăng ký mượn sách trực tuyến mà không cần nhờ thủ thư tạo hộ.

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* **Họ và tên:** Bắt buộc nhập, độ dài từ 2 đến 100 ký tự, không được chứa chữ số và ký tự đặc biệt.  
* **Email:** Bắt buộc, đúng định dạng, không được trùng lặp với Email đã có trong cơ sở dữ liệu.  
* **Số điện thoại:** Bắt buộc nhập, chỉ bao gồm các ký tự số, độ dài từ 10 đến 11 số, bắt đầu bằng số 0\.  
* **Độ phức tạp mật khẩu:** Tối thiểu 8 ký tự, chứa ít nhất 1 chữ hoa, 1 chữ thường, 1 số và 1 ký tự đặc biệt.  
* **Mật khẩu xác nhận:** Bắt buộc nhập và phải trùng khớp hoàn toàn với mật khẩu đã nhập ở trên.

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 3.1: Đăng ký tài khoản thành công**  
  * **Given:** Khách truy cập đang ở form Đăng ký tài khoản mới của ứng dụng. Địa chỉ email newpatron@gmail.com chưa từng tồn tại trên hệ thống.  
  * **When:** Người dùng nhập: Họ tên ("Lê Hồng Phong"), Email ("newpatron@gmail.com"), SĐT ("0901234567"), Mật khẩu ("PhongLMS2026\!"), nhập lại mật khẩu khớp hoàn toàn và nhấn nút "Xác nhận Đăng ký".  
  * **Then:**  
    1. Hệ thống kiểm tra hợp lệ toàn bộ dữ liệu ở phía Client.  
    2. Hệ thống gửi yêu cầu tạo tài khoản lên máy chủ Dataverse.  
    3. Dataverse tạo 1 bản ghi mới trong bảng Contact liên kết chặt chẽ với bản ghi mới trong bảng cr\_AppCredential (lưu Email, mật khẩu được băm kết hợp với chuỗi muối Salt ngẫu nhiên, vai trò mặc định là Độc giả \- 300000001).  
    4. Hiển thị Toast thông báo thành công màu xanh lục: *"Đăng ký tài khoản độc giả thành công\! Hệ thống đang đưa bạn quay lại màn hình đăng nhập..."*.  
    5. Sau đúng 3 giây, ứng dụng đưa người dùng về lại màn hình Đăng nhập lớp 2, ô nhập Email được tự động điền sẵn giá trị newpatron@gmail.com.  
* **AC 3.2: Ngăn chặn đăng ký khi trùng lặp Email**  
  * **Given:** Khách truy cập đang ở form Đăng ký tài khoản. Email existpatron@gmail.com đã tồn tại trong bảng cr\_AppCredential.  
  * **When:** Người dùng nhập các thông tin đăng ký hợp lệ nhưng điền ô Email là existpatron@gmail.com và nhấn nút "Xác nhận Đăng ký".  
  * **Then:**  
    1. Hệ thống thực hiện gửi yêu cầu kiểm tra trùng lặp lên Dataverse.  
    2. Dataverse phản hồi lỗi trùng lặp dữ liệu độc giả.  
    3. Form đăng ký không được gửi đi, màn hình hiển thị thông báo lỗi màu đỏ ngay dưới ô nhập Email: *"Email này đã được sử dụng. Vui lòng chọn email khác."*  
    4. Trường nhập mật khẩu được giữ nguyên để độc giả không cần nhập lại từ đầu.

## **MODULE 3: TRA CỨU & TÌM KIẾM SÁCH (CATALOG & SEARCH ENGINE)**

### **US-04: Tìm kiếm sách theo từ khóa áp dụng cơ chế Debounce**

* **Mã định danh:** US-CAT-01  
* **Phát biểu:As a** Độc giả hoặc Thủ thư đã đăng nhập,  
  **I want to** nhập từ khóa vào ô tìm kiếm và thấy danh sách tự động lọc kết quả mà không cần bấm nút tìm kiếm,  
  **So that** tôi tiết kiệm thời gian tìm kiếm sách và hệ thống không bị quá tải do gửi quá nhiều yêu cầu API liên tục.

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* Hệ thống bắt buộc sử dụng kỹ thuật **Debounce trì hoãn 300ms** khi người dùng gõ từ khóa tìm kiếm.  
* Từ khóa tìm kiếm hỗ trợ tra cứu chéo trên các trường dữ liệu: Tiêu đề sách (cr\_title) và Mã số ISBN (cr\_isbn).

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 4.1: Tìm kiếm sách hoạt động chuẩn cơ chế Debounce**  
  * **Given:** Độc giả đã đăng nhập thành công và đang ở giao diện Danh mục sách (Catalog). Hệ thống giám sát Network Request của trình duyệt đang hoạt động.  
  * **When:** Người dùng gõ nhanh và liên tục cụm từ khóa "React" vào ô tìm kiếm.  
  * **Then:**  
    1. Trong suốt thời gian người dùng đang gõ các ký tự "R", "e", "a", "c", "t", không có bất kỳ yêu cầu mạng API nào được gửi đi.  
    2. Sau khi người dùng dừng gõ phím hoàn toàn và thời gian chờ chạm mốc đúng 300ms, hệ thống kích hoạt duy nhất **1 API Request** lên Dataverse: GET /cr\_books?$filter=contains(cr\_title, 'React') or contains(cr\_isbn, 'React').  
    3. Giao diện hiển thị đúng danh sách các cuốn sách liên quan đến React (ví dụ: *"Lập trình React"*).

### **US-05: Lọc danh mục sách theo thể loại kết hợp phân trang phía Server**

* **Mã định danh:** US-CAT-02  
* **Phát biểu:As a** Độc giả hoặc Thủ thư đã đăng nhập,  
  **I want to** chọn thể loại sách từ bộ lọc và chuyển tiếp các trang danh mục một cách mượt mà,  
  **So that** tôi có thể duyệt danh sách hàng ngàn cuốn sách của thư viện theo từng nhóm nhỏ mà không bị đơ giật màn hình.

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* Số lượng đầu sách hiển thị tối đa trên một trang: **12 đầu sách**.  
* Quy trình chuyển trang bắt buộc sử dụng phân trang phía máy chủ (Server-side Pagination) thông qua các tham số OData query:  
  * Trang số 1: $top=12&$skip=0  
  * Trang số 2: $top=12&$skip=12  
  * Trang số ![][image2]: $top=12&$skip=(N-1) \\times 12  
* Trong quá trình tải dữ liệu từ API, hệ thống bắt buộc hiển thị bộ lọc Loading Shimmer (khung xương giả lập giao diện) tại khu vực danh sách sách.

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 5.1: Chuyển trang danh mục sách thành công**  
  * **Given:** Thư viện đang lưu trữ tổng cộng 30 cuốn sách. Độc giả đang ở giao diện danh sách trang 1 (hiển thị 12 cuốn sách đầu tiên).  
  * **When:** Người dùng nhấn vào nút chuyển sang Trang số 2 trên thanh phân trang.  
  * **Then:**  
    1. Hệ thống ẩn danh sách sách hiện tại và hiển thị các khối xám chuyển động Shimmer Loading.  
    2. Gửi API Request lên Dataverse với cấu hình phân trang: GET /cr\_books?$top=12&$skip=12.  
    3. Sau khi API phản hồi thành công, Shimmer Loading biến mất, giao diện hiển thị danh sách 12 cuốn sách tiếp theo.  
    4. Thanh phân trang phía dưới cập nhật trạng thái hiển thị đang ở trang số 2 / 3\.

## **MODULE 4: CHI TIẾT SÁCH & QUY TRÌNH ĐĂNG KÝ MƯỢN (BORROW FLOW)**

### **US-06: Đăng ký mượn sách trong hạn mức cho phép**

* **Mã định danh:** US-BOR-01  
* **Phát biểu:As a** Độc giả đã đăng nhập,  
  **I want to** gửi yêu cầu đăng ký mượn sách trực tuyến đối với cuốn sách tôi yêu thích,  
  **So that** thủ thư có thể chuẩn bị sẵn sách vật lý cho tôi trước khi tôi qua quầy nhận sách.

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* **Hạn mức mượn tối đa:** Độc giả chỉ được phép mượn tối đa **3 cuốn sách cùng một lúc** trên toàn hệ thống (Tổng các phiếu mượn có trạng thái Chờ duyệt và Đang mượn ![][image3]).  
* **Xác lập ngày tự động:** Ngày mượn mặc định là ngày hiện tại. Ngày hạn trả mặc định được tính toán tự động bằng công thức:  
  ![][image4]  
* Khi độc giả bấm xác nhận, hệ thống phải liên kết phiếu mượn trực tiếp với ID độc giả được lưu trữ trong session đăng nhập lớp 2\.

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 6.1: Đăng ký mượn sách thành công**  
  * **Given:** Độc giả "Nguyễn Văn A" (ID: PAT-1122) đã đăng nhập, hiện tại đang mượn 1 cuốn sách (chưa vượt hạn mức 3 cuốn). Cuốn sách "Lập trình TypeScript" đang có 2 bản sao vật lý ở trạng thái "Sẵn sàng" trong kho.  
  * **When:** Người dùng mở popup Chi tiết sách "Lập trình TypeScript", nhấn nút "Đăng ký mượn sách" và nhấn "Xác nhận" trên hộp thoại thông tin mượn.  
  * **Then:**  
    1. Hệ thống thực hiện gửi yêu cầu tạo bản ghi phiếu mượn lên Dataverse.  
    2. Bản ghi mới được tạo thành công trong bảng cr\_BorrowRecord với cr\_status \= 200000000 (Chờ duyệt), cr\_patronid tự động liên kết với mã PAT-1122.  
    3. Hộp thoại chi tiết đóng lại, hiển thị Toast thông báo thành công màu xanh lá: *"Gửi yêu cầu mượn sách thành công\! Vui lòng chờ thủ thư phê duyệt tại quầy."*

### **US-07: Khóa đăng ký mượn khi sách không còn bản sao khả dụng hoặc vượt hạn mức**

* **Mã định danh:** US-BOR-02  
* **Phát biểu:As a** Độc giả đã đăng nhập,  
  **I want to** hệ thống tự động khóa tính năng đăng ký mượn và đưa ra thông báo rõ ràng khi sách đã hết hoặc tôi đã mượn quá số lượng cho phép,  
  **So that** tôi biết chính xác tình trạng sách vật lý và quy định của thư viện để xử lý phù hợp.

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* Nút "Đăng ký mượn sách" phải bị chuyển sang trạng thái disabled (không cho phép tương tác chuột) và hiển thị thông báo lỗi cụ thể tương ứng nếu vi phạm bất kỳ điều kiện mượn nào.

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 7.1: Chặn đăng ký mượn sách khi đã mượn vượt quá hạn mức (Quota Exceeded)**  
  * **Given:** Độc giả "Nguyễn Văn A" đang mượn 2 cuốn sách và đang có 1 cuốn sách khác nằm trong danh sách chờ duyệt (đã đạt hạn mức tối đa là 3 cuốn).  
  * **When:** Độc giả mở chi tiết một cuốn sách thứ 4 bất kỳ trên giao diện.  
  * **Then:**  
    1. Nút "Đăng ký mượn sách" hiển thị ở trạng thái bị khóa hoàn toàn.  
    2. Một dòng thông báo màu đỏ xuất hiện nổi bật ngay dưới nút: *"Bạn đã đạt hạn mức mượn tối đa 3 cuốn sách. Vui lòng hoàn thành việc trả sách để mượn cuốn sách mới."*  
* **AC 7.2: Chặn đăng ký mượn khi sách đã hết bản sao sẵn sàng**  
  * **Given:** Cuốn sách "Lập trình C\#" có tất cả các bản sao vật lý đang ở trạng thái Đang mượn hoặc Bảo trì (Số lượng bản sao sẵn sàng 100000000 bằng ![][image5]). Độc giả đang mượn 0 cuốn sách.  
  * **When:** Độc giả mở chi tiết cuốn sách "Lập trình C\#".  
  * **Then:**  
    1. Nút "Đăng ký mượn sách" bị khóa và đổi nhãn văn bản thành: *"Hết sách khả dụng"*.  
    2. Xuất hiện dòng cảnh báo nhỏ màu đỏ phía dưới: *"Hiện không còn bản sao vật lý nào của sách này sẵn sàng trong kho."*

## **MODULE 5: PHÊ DUYỆT YÊU CẦU MƯỢN SÁCH (LIBRARIAN APPROVAL)**

### **US-08: Phê duyệt yêu cầu mượn sách vật lý tại quầy**

* **Mã định danh:** US-APP-01  
* **Phát biểu:As a** Thủ thư đã đăng nhập,  
  **I want to** duyệt yêu cầu đăng ký mượn của độc giả ngay khi tôi bàn giao sách vật lý cho họ tại quầy,  
  **So that** hệ thống ghi nhận chính xác thời gian bắt đầu mượn sách và khóa bản sao sách vật lý đó khỏi danh sách khả dụng trong kho.

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* Giao diện phê duyệt mượn sách chỉ hiển thị cho người dùng có vai trò Librarian (300000000).  
* Thao tác phê duyệt phải thực hiện thay đổi dữ liệu đồng bộ (Transaction):  
  * Đổi trạng thái phiếu mượn cr\_BorrowRecord sang Đang mượn (200000001).  
  * Đổi trạng thái bản sao sách cr\_BookCopy sang Đang mượn (100000001).  
* Nếu quá trình cập nhật 1 trong 2 bảng trên bị lỗi kết nối giữa chừng, toàn bộ tiến trình phải được khôi phục trạng thái cũ (Rollback) để đảm bảo toàn vẹn dữ liệu.

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 8.1: Phê duyệt mượn sách thành công**  
  * **Given:** Thủ thư đã đăng nhập lớp 2 thành công và đang xem giao diện tab "Yêu cầu chờ duyệt". Có một yêu cầu mượn sách chờ duyệt của độc giả "Nguyễn Văn A" đối với bản sao sách mang mã vạch BC-1002 (Trạng thái bản sao hiện là Sẵn sàng).  
  * **When:** Thủ thư bấm vào nút "Phê duyệt" trên dòng yêu cầu mượn tương ứng.  
  * **Then:**  
    1. Hệ thống gửi yêu cầu cập nhật đồng thời lên Dataverse.  
    2. Trạng thái của phiếu mượn chuyển sang Đang mượn.  
    3. Trạng thái bản sao sách BC-1002 tự động cập nhật sang Đang mượn.  
    4. Yêu cầu mượn biến mất khỏi danh sách chờ duyệt.  
    5. Hiển thị Toast thông báo phê duyệt thành công: *"Đã phê duyệt và bàn giao sách thành công\!"*

### **US-09: Từ chối yêu cầu mượn sách của độc giả**

* **Mã định danh:** US-APP-02  
* **Phát biểu:As a** Thủ thư đã đăng nhập,  
  **I want to** từ chối yêu cầu mượn sách của độc giả kèm lý do cụ thể khi sách bị lỗi hoặc có sự cố,  
  **So that** độc giả biết lý do yêu cầu của họ không được chấp thuận và bản sao sách vật lý được hoàn trả lại danh sách sẵn sàng.

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* Khi từ chối, thủ thư bắt buộc phải nhập lý do từ chối. Trường lý do từ chối không được để trống hoặc chứa toàn khoảng trắng.  
* Phiếu mượn chuyển trạng thái sang Từ chối (200000003), bản sao sách vật lý giữ nguyên trạng thái Sẵn sàng (100000000).

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 9.1: Từ chối yêu cầu mượn sách thành công**  
  * **Given:** Thủ thư đang xem danh sách yêu cầu chờ duyệt. Có một phiếu mượn chờ duyệt của độc giả "Nguyễn Văn A".  
  * **When:** Thủ thư nhấn nút "Từ chối" trên dòng yêu cầu, nhập lý do từ chối là *"Bản sao sách bị rách trang đang bảo trì"* vào popup yêu cầu lý do và nhấn "Xác nhận từ chối".  
  * **Then:**  
    1. Hệ thống gửi yêu cầu cập nhật trạng thái phiếu mượn sang Từ chối (mã 200000003), trường ghi chú cr\_notes được ghi nhận chuỗi ký tự lý do từ chối vừa nhập.  
    2. Bản sao sách vật lý liên quan giữ nguyên trạng thái sẵn sàng trong kho.  
    3. Yêu cầu mượn biến mất khỏi danh sách chờ duyệt của thủ thư.

## **MODULE 6: QUY TRÌNH NHẬN SÁCH TRẢ & XỬ LÝ PHẠT TRỄ HẠN (RETURN & FINE FLOW)**

### **US-10: Tìm kiếm phiếu mượn bằng mã vạch khi độc giả trả sách**

* **Mã định danh:** US-RET-01  
* **Phát biểu:As a** Thủ thư đã đăng nhập,  
  **I want to** nhập hoặc quét mã vạch của bản sao sách vật lý độc giả mang trả,  
  **So that** hệ thống tự động tìm ra chính xác phiếu mượn đang hoạt động tương ứng để làm thủ tục trả sách nhanh chóng.

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* Hệ thống phải tự động tìm kiếm và trích xuất ra duy nhất **Phiếu mượn đang hoạt động** (có trạng thái là Đang mượn hoặc Trễ hạn) liên kết với mã vạch bản sao vừa nhập.

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 10.1: Tìm kiếm phiếu mượn bằng mã vạch hợp lệ**  
  * **Given:** Thủ thư đang ở màn hình tab "Xử lý nhận sách trả". Sách vật lý có dán mã vạch BC-3009 đang được độc giả mượn hoạt động trên hệ thống.  
  * **When:** Thủ thư nhập mã vạch BC-3009 vào ô tìm kiếm mã vạch và bấm nút "Kiểm tra".  
  * **Then:**  
    1. Hệ thống thực hiện tìm kiếm bản ghi mượn trả liên quan đến mã vạch này trên Dataverse.  
    2. Màn hình hiển thị đầy đủ thông tin chi tiết của giao dịch bao gồm: Tên cuốn sách, Tên độc giả mượn, Ngày mượn, Ngày hẹn trả và Trạng thái phiếu hiện tại.

### **US-11: Tự động tính toán phạt trễ hạn và chốt thu tiền phạt khi trả sách**

* **Mã định danh:** US-RET-02  
* **Phát biểu:As a** Thủ thư đã đăng nhập,  
  **I want to** hệ thống tự động tính số ngày trễ hạn và số tiền phạt tương ứng của độc giả, đồng thời bắt buộc tôi phải xác nhận đã thu đủ tiền phạt trước khi hoàn thành thủ tục,  
  **So that** hoạt động thu phạt được thực hiện minh bạch, chính xác theo đúng quy định thư viện.

#### **1\. Ràng buộc & Quy tắc nghiệp vụ (Business Rules):**

* **Tính toán ngày trễ:** Lấy ngày giờ hiện tại làm ngày trả thực tế và so sánh với ngày hẹn trả (cr\_duedate).  
  ![][image6]  
  *(Kết quả số ngày trễ được làm tròn lên thành số nguyên dương gần nhất).*  
* **Công thức phí phạt:**  
  ![][image7]  
  * Giá trị phí phạt tối đa được giới hạn ở mức trần tối đa là ![][image8] cho một phiếu mượn.  
* **Cơ chế chốt chặn thu tiền (Fine Gatekeeper):** Nếu phí phạt phát sinh ![][image9], nút "Xác nhận hoàn thành trả sách" bắt buộc phải hiển thị ở trạng thái bị khóa (disabled). Hệ thống hiển thị một Checkbox bắt buộc: *"Xác nhận đã thu đủ số tiền \[X\] VND tiền phạt trễ hạn từ độc giả"*. Thủ thư tích chọn vào Checkbox này thì nút xác nhận mới được kích hoạt (enabled).

#### **2\. Tiêu chí nghiệm thu (Acceptance Criteria):**

* **AC 11.1: Trả sách đúng hạn và không phát sinh phí phạt**  
  * **Given:** Độc giả mang trả cuốn sách BC-2005 đúng hạn (Hạn trả: 2026-06-01, ngày thực hiện trả sách hôm nay: 2026-05-25). Thủ thư đã tìm thấy phiếu mượn tương ứng trên màn hình.  
  * **When:** Thủ thư kiểm tra thông tin trả sách hiển thị trên màn hình.  
  * **Then:**  
    1. Trường hiển thị số ngày trễ ghi nhận trạng thái: *"Đúng hạn"*.  
    2. Trường phí phạt tự động hiển thị số tiền: *"0 VND"*.  
    3. Hộp kiểm (Checkbox) thu tiền phạt không xuất hiện trên màn hình.  
    4. Nút bấm "Xác nhận hoàn thành trả sách" hiển thị ở trạng thái kích hoạt (enabled). Thủ thư nhấn xác nhận, phiếu mượn đổi trạng thái thành Đã trả và sách quay về kho trạng thái Sẵn sàng.  
* **AC 11.2: Trả sách trễ hạn và xử lý thu phí phạt trễ hạn**  
  * **Given:** Độc giả trả cuốn sách BC-3009 bị trễ hạn (Hạn trả: 2026-05-20, ngày thực hiện trả sách hôm nay: 2026-05-25 \- trễ hạn 5 ngày). Thủ thư đã tìm thấy phiếu mượn tương ứng.  
  * **When:** Thủ thư xem thông tin tính toán hiển thị trên màn hình trả sách.  
  * **Then:**  
    1. Trường hiển thị số ngày trễ hiển thị cảnh báo đỏ: *"Trễ 5 ngày"*.  
    2. Trường phí phạt tự động tính toán và hiển thị: *"25,000 VND"*.  
    3. Nút bấm "Xác nhận hoàn thành trả sách" hiển thị ở trạng thái bị khóa (disabled) hoàn toàn.  
    4. Checkbox yêu cầu xác nhận thu tiền phạt hiển thị nội dung: *"Xác nhận đã thu đủ số tiền 25,000 VND tiền phạt từ độc giả"*.  
    5. Thủ thư tích chọn vào Checkbox này. Nút "Xác nhận hoàn thành trả sách" lập tức chuyển sang trạng thái kích hoạt (enabled).  
    6. Thủ thư nhấn xác nhận, phiếu mượn chuyển trạng thái sang Đã trả, giá trị phí phạt 25,000 VND được ghi nhận vĩnh viễn vào hệ thống, sách quay về trạng thái Sẵn sàng.

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAZCAYAAAB3oa15AAAD+klEQVR4XtVXPWgUQRTexQQsoqLJEb3s7uxeoiGaQrISK7GQgClikQgGrpZYShC1EPxpJGC0CSZYCFaCBIxIsIuiFv4UKpjSxsZKwUILm/i9mdm9mdmZzd0pgh88Zua97715b/72zvMU+JaeNlbVJqUt6EHcId0Wgc3sGlxVWIKQiqt9m7UErbGbmqTMlqEZzp/DOYsswFxUJ78NyFjUxHG8O4qiJcbYcq1W26fxJLHSU+kiAfdKEAS7irn4+eJnQ29gYGA7gu5RWCa2BGHYj8mP9fVVu816ZaycI3h93QrNozHmWAvD8AiS34H+EyR5kfqS4sNvP/QPSeI4OdXwNqqgYaVS6UqSZBTkS5DvcL6gswQwcUATw34dE06jfYR2Lk3TTp0T5RyNNyJ4SPwE4nysVqs9NEa/DjkHzlUWsVfgr2B8F3KbRI2fI6vjvy+AANI4nM5DTqP/kwowjxvGHbDdR3ILfAgFiu6F7gNkUtI6kIDGsfEoPvrPaOHkeCJfNPDlsbpDi0EiY0so5908TgiSwvFHFDFjB3wqcgjJfVWSJT0VtQxZxeptjYjDTA6HxoPMoP9icHBwG6VABaDouuT6tFvQjSn+CtSktQJ8pQDzCHEbJmEb1KoWTHYP+k+0ypwTFTkW3gH03wdBuBcmH/1rYRgMEw/9KRQzS/psBzeHJLkL4IFnbQUkIrEv0Nc4x1qAnxXAeaRAexLyGrISJ/FZ0qE4hvGi8hq1hrICSFcsQCYW8WOXNjjMtQMUOzVtBLqosC2hiFEZ9yD4L0nQf4N23PThUHeorIDC6kpHmRidezr/jh2QPHGHhgqn2BfxwZmhIV1c9J/jtRomoeKwNbfASXIfG5jzEsuLxpPTV1cWgLMdiztQ2CWTl/SaNlp12Oaz5xL9Oh6EdXpms6cW40nGHwdn+vIS8+Ng3QH5wkT1LAS+kPTyrDL5uqgc1Zd4xMl4qq0f5x3zLdL5z3TyKPJnNntqWf7UOgsoe0bFGcXkD2Bf8GUUWk2M16GfpvGIwvGUmUweh7DSC0Qfzyk1MSY+bG+Rz04SqaMdaCyMWgcCnwHxMwjfIBuQX0yMb5JkbFolGfgyfA6j/xhyI/vCck6sczSe8UUFZwz2Oc9YVnApyLswwB0IxB2I8jtQsgNuNJzSdKQTP9QORSyaoJVVSDlowpA4Yts5rxFB9OjXJRKapyOUmxSgsKOwr0l5msTx8czmKMGhlii3mij7byEtauMik16naz0DTgNHudXEPyzA7qv8uSkQCgoLmuG0gr8VzxKnoCooWoTqb11AG0wnQ5XDqrRBCWKJrcKi8khr1zeN9twbXkX/oqZ98FjFgO1U7fJw7EApmiZq+A2YmhsStwEm2wAAAABJRU5ErkJggg==>

[image2]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAAaCAYAAABVX2cEAAACAklEQVR4XrVUvUrEQBC+4Fkoih54iEd2N0nhIRxY5BmEs7GwEMXSVrTUSuRsrhAObYTrxVew8AEEH8AXsLIR7BT8+SbZzc4mm6t04NskM998OzO7pNEoW6CBRT/MUmM65lAmJfGYl+JzFkm8Km5MsBJr8E2rUetxY65WKc9oKaUOgHEGqcZRFJ2KMJwxhBiOKI6uCg4glRzCu+go0YOcIGxqvEPwS0q1YXhpmk7DHwMPBCnlkVRqBdGpfxArBHOD4B4BxDMkvEHwDu6miXe73XkIXOeQrSLRaDCtACJDQpIkqxC7I0ERip4hQHwNvktCYFryGURawIiw1G7PocI+kr7xPDccfG8D+wSWmps5SVqUlCmETgj0jeoWkPSolHyO43iZWHgfyJyXcp2K0axCIbYIxofZHELwB7FdmpeiWeUd2Hm5lpem55UQTASVxBB8ge+eqqFZ6QQ7LWf4Ac1LtdDmqI1ZERgngOAFRD7oIvtmZUelVxwz7TqwlDxGUSFEL7smuHuY3bqN+o1aPAZ2yh1owabKrol8Us6sTO160Uf9SkMGPtHKLaHT6cza8gM6nD42u6nW41y1mt+Nx1mmWHMi9TS3FebSm1l38fZHYtpnrSC6xpO8FMfBdnJ2YzFrZTnfIXit5oAyK28wwSoVsq/Jqd7opIp59z6Wz+cTZKXx2C+uvmD1+BSGlAAAAABJRU5ErkJggg==>

[image3]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAZCAYAAABQDyyRAAACoElEQVR4Xs1WPYsUQRCd5TxQ/ARdltud7Zo5FxZFQR1BMBEEg0Mw8QJBMLl/YGJiYiQigrEngpGCgZF4YCCogf4AEcxMTUzM9VV370x3V/W4IIhvqZ3uqlcfXV2zbFEwBvY7gFAomj70sTVbqNPsurLI6/ssf4NcVOUAMXUQ7HNBNDBX8JVsAjm9g7V2X8EzQGtXbAKZmiaTyWGWqqou4FlCtdJZBZRMSQFEtAa5b4iuxieI0TRnVpH0jjHmoZdN+DyB73fIxZTvoQT7FwV0ccJB8WAVPghwHI7PyNAjPGvBSzCdTq8g4U/wr7OwbjIeH4HvZ5Yx1rGHOM1gBcTLkLdebvNdBuReEBn2/QV5wMK6+Xy+H+v3sH3Dcy31sRiNRntR8RZIH3HqG2VZ7mFJeRai6FjFsfzOatCVE0j8A7EfY7vLuzjw6ZDwLtr2htwduWlt3T2UpH2o6uoQC2Keh3wwZJ6vrx89mPIKDMy5uNXKPCyB1IfjermG2C/Q3W1+HeU53KYbNnLD1nUgDp1rSlpACL5KxN8xhr7WdU2tQXPiITE8QIZeWkELC74WQRYKi+FwuM8PbXsEBjrxlNxw3mzJIkSg4EGyg0lmC87vuJVN06wqTbFg1Ww2O8D37RNtsCzIiwLQiVuav0Omndj7V9O8RoBLqXEBJNkN3ivIl3JanmRhvb0CMjtk3wQ63Xn0oW2gH8q0qgWSoquqPoUiP6GYeyzBLyEn34jIOuRbkO4lYobv2DEWLgC/A2f5+lKeRY2pxHRu2kqthGsnFKyZn8aI2xCsRT6lm/9JAXHCVLoCSBYQ5k4VooBEpdiLnFYi5nUnS/1FhR7ZUgTTIaOO0MdRi0vhSS13ibqWCdxZtT+o/pkPETv9OZ98jS3CPH79Gz0WhHjQzezXAAAAAElFTkSuQmCC>

[image4]: <data:image/png;base64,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>

[image5]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAaCAYAAACO5M0mAAABT0lEQVR4XpWQv07EMAzGWyEmTmK5UFQaOykjTBQ2ZrZbWO8BkBhuuIVHYGXgBXgIFsRQiZEZiQWJp2CFz0napn9O4qy6beyfP8dOErHUvb3Jfzh34TQcutfYmlyvqmeDNsOuo9Zjxf+DO4XWx8R0Ka6UmnWpABprDpn5mYnumXjpnOmNmK9jMIXCA8BHFwmttdaniH0gd+JYXRRHUPiGwrJpJJbn+VxA5NauEve6wOGHiBfxMHJHgLUx5slV4l4LgL8CxopKzWe4Yw34NcsO9jzIApIHB4oQqaUoEWCTogNZQLUF6IZhGWa6tR9G9hXWY4y9iae21mQY5gsCd+3CZdnjhRey8E9ZfNvJWosYvaN6Ba/E0eEFwVuP+MdZVZ3tovocfiVeluV+SAW59uu7TlujGIg+GAej1mOLM9uAk7GN1eEe7X3bnx4wOE4qpskfEx1B66fVB3gAAAAASUVORK5CYII=>

[image6]: <data:image/png;base64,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>

[image7]: <data:image/png;base64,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>

[image8]: <data:image/png;base64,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>

[image9]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAZCAYAAABQDyyRAAACkklEQVR4XqVVsYoUQRCdZTGQOxXxxsHdne6ZZWEDRcQVDg+FC+5CMZUzFBMRhBP8AzHfHzj8ggs1FC8R7iLB0MCP2MTIVzPd09Xd1bMu96CY3nqvqquqe2azrMPAe3Rr/tsglFwKLoGQam0BAplAv7Jh+yUcKaVLk1KESOoShOCWpyEIGbxC5QQxeGO9Skbmeb5NVlX1vlLq7mKxuCLpfCQJh0gSFzZQWr/RWp+1pl7i+V4rfVFV1QMmc8sOki9AJLlsAWY0Q5cg3CLewXMENDZ7DPtTluU9MuMm/1vYtx0ci/U1QFW7qPILzuldcbvY8jKmNhVcrIAldT6fz6+RWQb5n8C/wvPASA3V8oO6ru9DcIpilqPRqOxEEDidUABDvpNvU5dk9hKSn6KUVgvkXoE77nJJ6Whz08UpGW7xbiQNurZAEwVifiupAEUFaCrgY6v2osNUWTabza6TIfADEp5VdfUc7mFDJqaBi3aHzj89Ab3CkX8WQnk6M3KGh7ioCD6C/UJBhwGd2Rg7gbAAApvAstsg3MgDkbCiKLYQ9AqVf4e94B+UMJ42xDm3dwD3gczqWAHHQViIQTYej28h4JOxrwjag3voTyfcvgV1CDvHyG+SWR3WB/D/9d4CDjPCuVL6BKITWpN5Ag/c4dZlOXmqpe+Aar4DP6bT6Y0w1xBj26NOqWPqvvGaIwi7juqIMdD05cMUyHBs+1qp11Vd/ey+hDZJczZaHUJ4NJlMrv5Pdgd5AnaN6RVkaOoZJvGovTs9G6SpNMMRqdgEQ7eIJNHDcESqTQtowNkuAfu9JryF0bD4DdPEbOwhyF5CmlmHsNQoE/9j8v3uEb8pLibmhGSiS8CGr2dSILe0IfwC+rJx7h/gPGzYbxBAwgAAAABJRU5ErkJggg==>