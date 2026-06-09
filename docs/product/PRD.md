# **TÀI LIỆU YÊU CẦU SẢN PHẨM (PRD) \- BẢN ĐẶC TẢ CHI TIẾT TOÀN DIỆN**

## **DỰ ÁN: HỆ THỐNG QUẢN LÝ THƯ VIỆN (LIBRARY MANAGEMENT SYSTEM)**

| Thông tin | Chi tiết |
| :---- | :---- |
| **Tên dự án** | Library Management Web App (LMS) |
| **Công nghệ Frontend** | React (v18+), TypeScript, Fluent UI / Tailwind CSS |
| **Công nghệ Backend** | Microsoft Dataverse (Web API, Security Roles, Custom API / Plugins) |
| **Môi trường triển khai** | Power Apps (Model-Driven App / Canvas App / Custom Page thông qua PCF Control) |
| **Cơ chế Xác thực** | **Bắt buộc 2 lớp tuần tự:** Đăng nhập Microsoft (Vào Power Apps) \-\> Đăng nhập Email nội bộ (Vào App) |
| **Phiên bản tài liệu** | 3.0 (Bản đặc tả chi tiết toàn diện \- Production & Automation Testing Ready) |

## **1\. TỔNG QUAN HỆ THỐNG & KIẾN TRÚC BẢO MẬT (SYSTEM ARCHITECTURE)**

### **1.1. Luồng Xác thực Hai Lớp Tuần tự (Sequential Two-Gate Security)**

Hệ thống bắt buộc áp dụng quy trình xác thực sau đối với **TẤT CẢ** người dùng (Thủ thư và Độc giả). Đây là chốt chặn bảo mật quan trọng nhất cần được kiểm thử nghiêm ngặt:

* **Lớp 1: Xác thực Hạ tầng (Microsoft Identity):**  
  * Người dùng bắt buộc phải đăng nhập bằng tài khoản Microsoft (Azure AD / Office 365\) của tổ chức để truy cập vào môi trường Power Apps.  
  * Nếu không có tài khoản Microsoft hợp lệ hoặc không thuộc Tenant của tổ chức, hệ thống Power Apps sẽ chặn ngay từ ngoài và không tải ứng dụng React lên.  
* **Lớp 2: Xác thực Nghiệp vụ (Application Identity):**  
  * Ngay sau khi ứng dụng React được tải thành công, hệ thống sẽ kiểm tra trạng thái Session trong bộ nhớ (sessionStorage).  
  * Nếu chưa tồn tại phiên làm việc hợp lệ, hệ thống sẽ khóa toàn bộ màn hình chức năng và chỉ hiển thị **Màn hình Đăng nhập nội bộ (Cổng 2\)**.  
  * Người dùng phải nhập **Email tự chọn (ví dụ: Gmail) \+ Mật khẩu cá nhân** đã đăng ký để hệ thống nhận diện danh tính nội bộ và phân quyền tương ứng (Thủ thư hoặc Độc giả).

\[Người dùng truy cập\]  
         │  
         ▼ (Bước 1: Xác thực Microsoft Account \- Azure AD)  
┌────────────────────────────────────────────────────────┐  
│ CỔNG HẠ TẦNG POWER APPS (Platform Gate)               │  
│  ├─► Đăng nhập Microsoft thành công \-\> Tải PCF Control  │  
│  └─► Thất bại \-\> Chặn truy cập (Microsoft Handle)      │  
└──────────────────────────┬─────────────────────────────┘  
                           │  
                           ▼ (Bước 2: Ứng dụng React được khởi chạy)  
┌────────────────────────────────────────────────────────┐  
│ KIỂM TRA PHIÊN LÀM VIỆC LỚP 2 (React State Guard)      │  
│  ├─► Đã có session hợp lệ \-\> Cho phép vào ứng dụng     │  
│  └─► Chưa có session      \-\> Hiện Màn hình Đăng nhập   │  
└──────────────────────────┬─────────────────────────────┘  
                           │  
                           ▼ (Người dùng nhập Email \+ Mật khẩu)  
┌────────────────────────────────────────────────────────┐  
│ CỔNG NGHIỆP VỤ (Application-Level Gate)                 │  
│  ├─► Gọi Custom API Dataverse mã hóa để xác thực       │  
│  ├─► Khớp thông tin \-\> Lưu Session \-\> Mở khóa chức năng│  
│  └─► Sai thông tin  \-\> Hiện lỗi đỏ, chặn truy xuất API │  
└────────────────────────────────────────────────────────┘

## **2\. THIẾT KẾ CHI TIẾT MÔ HÌNH DỮ LIỆU DATAVERSE (DATA SCHEMAS)**

Để đảm bảo các kịch bản kiểm thử tự động có thể kiểm tra chính xác tính toàn vẹn dữ liệu trong cơ sở dữ liệu Dataverse, dưới đây là đặc tả chi tiết của từng bảng:

### **2.1. Bảng cr\_Book (Danh mục Đầu sách)**

| Tên cột (Schema Name) | Kiểu dữ liệu | Độ dài / Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| cr\_bookid | Unique Identifier | Khóa chính | ID duy nhất sinh ra tự động |
| cr\_title | Single Line of Text | Max 200 ký tự, Bắt buộc | Tiêu đề của quyển sách |
| cr\_isbn | Single Line of Text | Max 13 ký tự, Bắt buộc, Unique | Mã số tiêu chuẩn quốc tế cho sách (chỉ chứa chữ số) |
| cr\_authorid | Lookup | Liên kết cr\_Author | Tham chiếu đến bảng Tác giả |
| cr\_categoryid | Lookup | Liên kết cr\_Category | Tham chiếu đến bảng Thể loại |
| cr\_publisher | Single Line of Text | Max 100 ký tự, Tùy chọn | Tên nhà xuất bản |
| cr\_publishyear | Whole Number | Từ ![][image1] đến ![][image2], Tùy chọn | Năm xuất bản của sách |
| cr\_coverimage | Image | Max size 5MB, Tùy chọn | Ảnh bìa sách hiển thị trên UI |
| cr\_description | Multiple Lines of Text | Max 2000 ký tự, Tùy chọn | Tóm tắt nội dung sách |

### **2.2. Bảng cr\_BookCopy (Bản sao Sách Vật lý)**

| Tên cột (Schema Name) | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| cr\_bookcopyid | Unique Identifier | Khóa chính | ID duy nhất của bản sao vật lý |
| cr\_bookid | Lookup | Liên kết cr\_Book, Bắt buộc | Tham chiếu đến đầu sách cha |
| cr\_barcode | Single Line of Text | Max 50 ký tự, Bắt buộc, Unique | Mã vạch dán trực tiếp trên sách vật lý |
| cr\_status | Choice (OptionSet) | Bắt buộc | Trạng thái hiện tại của quyển sách vật lý |
| cr\_location | Single Line of Text | Max 50 ký tự, Tùy chọn | Vị trí chính xác trong kho (Ví dụ: Kệ A1-Tầng 3\) |

* **Cấu hình giá trị OptionSet cho cr\_status:**  
  * 100000000: **Sẵn sàng (Available)** \- Đang ở trong kho, sẵn sàng cho mượn.  
  * 100000001: **Đang mượn (Borrowed)** \- Sách đã được phát cho độc giả.  
  * 100000002: **Bảo trì (Maintenance)** \- Sách bị rách, hỏng đang được sửa chữa.  
  * 100000003: **Thất lạc (Lost)** \- Không tìm thấy sách trong kho.

### **2.3. Bảng cr\_AppCredential (Tài khoản Đăng nhập Hệ thống Lớp 2\)**

| Tên cột (Schema Name) | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| cr\_appcredentialid | Unique Identifier | Khóa chính | ID duy nhất của tài khoản đăng nhập |
| cr\_linkedcontactid | Lookup | Liên kết Contact, Tùy chọn | Liên kết đến thông tin Độc giả (Nếu vai trò là Độc giả) |
| cr\_linkedsystemuserid | Lookup | Liên kết SystemUser, Tùy chọn | Liên kết đến tài khoản Microsoft (Nếu vai trò là Thủ thư) |
| cr\_email | Single Line of Text | Max 100 ký tự, Bắt buộc, Unique | Email tự chọn đăng nhập (ví dụ: Gmail) |
| cr\_passwordhash | Single Line of Text | Max 256 ký tự, Bắt buộc | Chuỗi mật khẩu đã được băm bằng SHA-256 |
| cr\_passwordsalt | Single Line of Text | Max 100 ký tự, Bắt buộc | Chuỗi muối ngẫu nhiên sinh ra khi tạo tài khoản |
| cr\_role | Choice (OptionSet) | Bắt buộc | Vai trò phân quyền nghiệp vụ nội bộ ứng dụng |
| cr\_isactive | Two Options (Boolean) | Mặc định: True | Trạng thái hoạt động (True: Hoạt động, False: Khóa) |
| cr\_lastlogin | Date and Time | Tùy chọn | Ghi nhận thời gian đăng nhập thành công gần nhất |

* **Cấu hình giá trị OptionSet cho cr\_role:**  
  * 300000000: **Thủ thư (Librarian)** \- Có toàn quyền quản lý, phê duyệt mượn trả.  
  * 300000001: **Độc giả (Patron)** \- Chỉ có quyền tìm kiếm và đăng ký mượn cho bản thân.

### **2.4. Bảng cr\_BorrowRecord (Phiếu mượn/trả sách)**

| Tên cột (Schema Name) | Kiểu dữ liệu | Ràng buộc | Mô tả |
| :---- | :---- | :---- | :---- |
| cr\_borrowrecordid | Unique Identifier | Khóa chính | ID duy nhất của giao dịch mượn trả |
| cr\_bookcopyid | Lookup | Liên kết cr\_BookCopy, Bắt buộc | Quyển sách vật lý cụ thể được mượn |
| cr\_patronid | Lookup | Liên kết Contact, Bắt buộc | Độc giả thực hiện mượn sách |
| cr\_borrowdate | Date and Time | Bắt buộc | Ngày giờ thực tế thủ thư giao sách cho độc giả |
| cr\_duedate | Date and Time | Bắt buộc | Hạn chót độc giả phải mang sách trả lại |
| cr\_returndate | Date and Time | Tùy chọn | Ngày giờ thực tế thủ thư xác nhận đã nhận lại sách |
| cr\_status | Choice (OptionSet) | Bắt buộc | Trạng thái của chu trình mượn trả |
| cr\_fineamount | Currency | Tùy chọn | Số tiền phạt thực tế phát sinh do trả trễ hạn |
| cr\_notes | Multiple Lines of Text | Max 1000 ký tự, Tùy chọn | Ghi chú của thủ thư khi giao/nhận sách |

* **Cấu hình giá trị OptionSet cho cr\_status:**  
  * 200000000: **Chờ duyệt (Pending)** \- Độc giả đã gửi yêu cầu mượn trên ứng dụng.  
  * 200000001: **Đang mượn (Approved/Active)** \- Yêu cầu đã được duyệt, sách đã được giao.  
  * 200000002: **Đã trả (Returned)** \- Sách đã được trả về kho thành công, kết thúc chu trình.  
  * 200000003: **Từ chối (Rejected)** \- Thủ thư từ chối yêu cầu mượn sách của độc giả.  
  * 200000004: **Trễ hạn (Overdue)** \- Đã quá ngày hạn trả nhưng sách vẫn chưa được trả lại.

## **3\. THIẾT KẾ TRẠNG THÁI (STATE MACHINE) & CHUYỂN ĐỔI DỮ LIỆU**

Hệ thống kiểm thử tự động cần kiểm tra kỹ lưỡng các chuyển động trạng thái (State Transitions) của các đối tượng để tránh tình trạng bất đồng nhất dữ liệu.

### **3.1. Sơ đồ Chuyển đổi Trạng thái của Sách Vật lý (cr\_BookCopy)**

 ┌──────────────┐      Độc giả gửi mượn      ┌──────────────┐  
 │   Sẵn sàng   │ ─────────────────────────► │   Đang mượn  │  
 │ (100000000)  │ ◄───────────────────────── │ (100000001)  │  
 └──────┬───────┘       Thủ thư nhận trả     └──────┬───────┘  
        │                                           │  
        │ Phát hiện hỏng                            │ Báo mất  
        ▼                                           ▼  
 ┌──────────────┐                            ┌──────────────┐  
 │   Bảo trì    │                            │   Thất lạc   │  
 │ (100000002)  │                            │ (100000003)  │  
 └──────────────┘                            └──────────────┘

### **3.2. Sơ đồ Trạng thái Phiếu mượn (cr\_BorrowRecord)**

1. Độc giả bấm nút mượn \-\> Tạo phiếu: Chờ duyệt (200000000).  
2. Thủ thư duyệt mượn \-\> Phiếu chuyển sang: Đang mượn (200000001). Đồng thời, Sách vật lý chuyển sang: Đang mượn (100000001).  
3. Thủ thư từ chối mượn \-\> Phiếu chuyển sang: Từ chối (200000003). Sách vật lý giữ nguyên: Sẵn sàng (100000000).  
4. Quá hạn trả mà chưa trả \-\> Phiếu chuyển sang: Trễ hạn (200000004).  
5. Độc giả trả sách \-\> Phiếu chuyển sang: Đã trả (200000002). Sách vật lý quay lại: Sẵn sàng (100000000).

## **4\. ĐẶC TẢ CHI TIẾT NGHIỆP VỤ & TIÊU CHÍ NGHIỆM THU (ACCEPTANCE CRITERIA)**

Dưới đây là đặc tả chi tiết tuyệt đối của từng Module chức năng. Các tiêu chí nghiệm thu được viết dưới dạng kịch bản **Given \- When \- Then (BDD)** để đội QC có thể dịch trực tiếp thành kịch bản kiểm thử tự động.

### **4.1. MODULE 1: ĐĂNG NHẬP & BẢO VỆ PHIÊN LÀM VIỆC (AUTHENTICATION)**

#### **1\. Ràng buộc dữ liệu & Logic xử lý hệ thống:**

* **Route Guarding:** Toàn bộ ứng dụng React phải được bao bọc bởi một bộ theo dõi trạng thái đăng nhập (Auth Context/Router Guard). Nếu biến isAuthenticated là False, bất kỳ nỗ lực đổi URL (URL manipulation) nào của người dùng để truy cập vào /catalog, /dashboard, /librarian đều phải bị chặn đứng ngay lập tức và đẩy ngược lại trang /login.  
* **Validation Input:**  
  * Trường Email: Bắt buộc, phải đúng định dạng RegEx chuẩn: ^\[a-zA-Z0-9.\_%+-\]+@\[a-zA-Z0-9.-\]+\\.\[a-zA-Z\]{2,}$. Nếu sai định dạng, hiển thị thông báo lỗi ngay dưới ô nhập liệu khi người dùng chuyển focus (onBlur).  
  * Trường Mật khẩu: Bắt buộc, độ dài tối thiểu là 8 ký tự. Ký tự phải bị ẩn mặc định dưới dạng dấu chấm, hỗ trợ icon con mắt để bật/tắt hiển thị mật khẩu.  
* **Xử lý bất đồng bộ (Asynchronous Behavior):** Khi người dùng bấm nút "Đăng nhập", nút này phải chuyển sang trạng thái Disabled và hiển thị một Icon Loading (Spinner) để ngăn chặn hành vi click nhiều lần (Double submission).

#### **2\. Kịch bản Tiêu chí Nghiệm thu (Acceptance Criteria):**

* **AC 1.1: Đăng nhập thành công với vai trò Độc giả (Patron)**  
  * **Given:** Ứng dụng đã được tải trong Power Apps (đã qua lớp bảo mật 1 của Microsoft). Người dùng đang ở màn hình đăng nhập lớp 2\. Tài khoản patron@gmail.com tồn tại trong hệ thống với mật khẩu băm tương ứng là Library123\! và có vai trò là 300000001 (Độc giả).  
  * **When:** Người dùng nhập Email là patron@gmail.com, nhập Mật khẩu là Library123\! và nhấn nút "Đăng nhập".  
  * **Then:**  
    1. Hệ thống thực hiện gọi Custom API cr\_ValidateAppCredentials của Dataverse.  
    2. API trả về mã thành công kèm theo thông tin của người dùng.  
    3. Ứng dụng lưu trữ một chuỗi JSON vào sessionStorage chứa thông tin: { "isAuthenticated": true, "email": "patron@gmail.com", "role": "Patron", "userId": "ID-CON-123", "displayName": "Nguyễn Độc Giả" }.  
    4. Màn hình Đăng nhập biến mất hoàn toàn. Ứng dụng chuyển hướng người dùng sang màn hình "Tra cứu sách" (Catalog).  
    5. Góc trên bên phải màn hình hiển thị tên chào mừng "Xin chào, Nguyễn Độc Giả".  
* **AC 1.2: Đăng nhập thành công với vai trò Thủ thư (Librarian)**  
  * **Given:** Người dùng đang ở màn hình đăng nhập lớp 2\. Tài khoản librarian@gmail.com tồn tại trong hệ thống với mật khẩu Librarian123\! và có vai trò là 300000000 (Thủ thư).  
  * **When:** Người dùng nhập đúng Email, đúng mật khẩu của thủ thư và nhấn nút "Đăng nhập".  
  * **Then:**  
    1. Hệ thống gọi API xác thực thành công.  
    2. Lưu trữ thông tin đăng nhập vào sessionStorage với trường "role": "Librarian".  
    3. Người dùng được chuyển hướng trực tiếp đến trang "Bảng điều khiển của Thủ thư" (Librarian Dashboard) có đầy đủ chức năng quản lý, duyệt mượn và nhận sách trả.  
* **AC 1.3: Đăng nhập thất bại do thông tin sai lệch**  
  * **Given:** Màn hình đăng nhập đang hiển thị trên trình duyệt.  
  * **When:** Người dùng nhập Email là incorrect@gmail.com, nhập Mật khẩu là Incorrect123\! và nhấn nút "Đăng nhập".  
  * **Then:**  
    1. Hệ thống hiển thị icon loading trên nút đăng nhập trong khi gọi API.  
    2. API trả về mã lỗi 401 Unauthorized kèm thông báo lỗi.  
    3. Trạng thái loading kết thúc, nút đăng nhập hoạt động bình thường trở lại.  
    4. Hiển thị thông điệp cảnh báo màu đỏ ngay trên form: *"Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại."*  
    5. Ô nhập liệu Mật khẩu tự động bị xóa sạch giá trị.  
* **AC 1.4: Tự động khôi phục trạng thái làm việc khi làm mới trang (Page Refresh)**  
  * **Given:** Người dùng đã đăng nhập lớp 2 thành công và đang xem trang chi tiết một cuốn sách.  
  * **When:** Người dùng nhấn nút F5 trên bàn phím để làm mới toàn bộ trang web.  
  * **Then:**  
    1. Ứng dụng React khởi chạy lại, tiến hành đọc thông tin khóa app\_user\_session từ sessionStorage.  
    2. Nhận diện phiên làm việc vẫn còn hiệu lực.  
    3. Ứng dụng bỏ qua màn hình đăng nhập, tự động khôi phục lại trạng thái giao diện và đưa người dùng vào đúng màn hình trước khi nhấn làm mới.

### **4.2. MODULE 2: ĐĂNG KÝ ĐỘC GIẢ MỚI (SELF-REGISTRATION)**

#### **1\. Ràng buộc dữ liệu & Logic xử lý hệ thống:**

* **Họ và tên:** Bắt buộc, tối thiểu 2 ký tự và tối đa 100 ký tự. Không được chứa chữ số hoặc các ký tự đặc biệt như @, \#, $, %, ...  
* **Email đăng ký:** Bắt buộc, đúng định dạng email chuẩn. Hệ thống phải thực hiện kiểm tra kiểm trùng trực tiếp (Unique Check). Nếu email đã tồn tại, hiển thị thông báo cảnh báo tức thì mà không cho phép gửi form.  
* **Số điện thoại:** Bắt buộc, chỉ cho phép nhập ký tự số từ 0 đến 9, độ dài bắt buộc từ 10 đến 11 số, bắt đầu bằng số 0\.  
* **Mật khẩu (Password Complexity):**  
  * Độ dài tối thiểu: 8 ký tự.  
  * Phải bao gồm ít nhất: 1 chữ cái viết hoa (A-Z), 1 chữ cái viết thường (a-z), 1 chữ số (0-9) và 1 ký tự đặc biệt (@, $, \!, %, \*, ?, &).  
* **Nhập lại mật khẩu:** Trường này bắt buộc phải trùng khớp hoàn toàn với trường mật khẩu phía trên. Nếu không trùng khớp, hiển thị thông báo lỗi màu đỏ: *"Mật khẩu xác nhận không trùng khớp."*

#### **2\. Kịch bản Tiêu chí Nghiệm thu (Acceptance Criteria):**

* **AC 2.1: Đăng ký tài khoản mới thành công**  
  * **Given:** Người dùng đang ở màn hình Đăng ký tài khoản của ứng dụng. Email testregister@gmail.com chưa từng tồn tại trên hệ thống.  
  * **When:** Người dùng nhập các thông tin: Họ tên ("Lê Văn Đăng"), Email ("testregister@gmail.com"), Số điện thoại ("0912345678"), Mật khẩu ("SecurePass2026\!"), Nhập lại mật khẩu ("SecurePass2026\!") và bấm nút "Xác nhận Đăng ký".  
  * **Then:**  
    1. Hệ thống gửi yêu cầu tạo tài khoản lên Dataverse.  
    2. Dataverse tạo một bản ghi mới trong bảng Contact để lưu thông tin cá nhân của Lê Văn Đăng.  
    3. Tạo một bản ghi mới trong bảng cr\_AppCredential lưu thông tin Email, vai trò mặc định là Độc giả (300000001), sinh chuỗi muối ngẫu nhiên (Salt) và băm mật khẩu bằng thuật toán SHA-256 trước khi lưu. Hai bảng này liên kết chặt chẽ với nhau thông qua lookup cr\_linkedcontactid.  
    4. Hệ thống hiển thị Toast thông báo thành công màu xanh lục: *"Đăng ký tài khoản độc giả thành công\! Hệ thống đang đưa bạn quay lại màn hình đăng nhập..."*.  
    5. Sau 3 giây, ứng dụng tự động chuyển hướng người dùng về trang đăng nhập, trường nhập Email được điền sẵn giá trị testregister@gmail.com.  
* **AC 2.2: Ngăn chặn đăng ký khi vi phạm độ phức tạp mật khẩu**  
  * **Given:** Người dùng nhập đầy đủ thông tin hợp lệ ở tất cả các trường, ngoại trừ trường Mật khẩu nhập vào là 123456 (không đủ độ phức tạp).  
  * **When:** Người dùng bấm nút "Xác nhận Đăng ký".  
  * **Then:**  
    1. Hệ thống không gửi bất kỳ yêu cầu tạo mới nào lên máy chủ Dataverse.  
    2. Ngay bên dưới trường Mật khẩu hiển thị thông báo cảnh báo lỗi: *"Mật khẩu không đạt yêu cầu bảo mật (tối thiểu 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt)."*  
    3. Nút bấm Đăng ký không hoạt động cho đến khi mật khẩu được sửa đổi hợp lệ.

### **4.3. MODULE 3: TRA CỨU & TÌM KIẾM SÁCH (CATALOG & SEARCH ENGINE)**

#### **1\. Ràng buộc dữ liệu & Logic xử lý hệ thống:**

* **Cơ chế Debounce:** Để tránh gửi hàng chục API Request vô ích lên Dataverse khi người dùng đang gõ từ khóa tìm kiếm (Ví dụ gõ chữ "Harry Potter" tạo ra 12 chữ cái), hệ thống bắt buộc phải áp dụng cơ chế trì hoãn (Debounce) với thời gian là **300ms**. Hệ thống chỉ kích hoạt gửi API tìm kiếm khi người dùng đã dừng gõ phím quá 300ms.  
* **Phân trang dữ liệu (Server-side Pagination):**  
  * Số lượng bản ghi hiển thị tối đa trên một trang: **12 đầu sách**.  
  * Khi chuyển trang, ứng dụng phải gửi request lên Dataverse sử dụng các tham số OData query chuẩn để lấy đúng phạm vi dữ liệu:  
    * Trang 1: $top=12&$skip=0  
    * Trang 2: $top=12&$skip=12  
    * Trang 3: $top=12&$skip=24  
* **Hiệu ứng Khung xương (Shimmer/Skeleton Loading):** Trong thời gian chờ kết quả API trả về, ứng dụng phải hiển thị các khối xám chuyển động mô phỏng giao diện danh sách sách để tăng trải nghiệm người dùng, tuyệt đối không để màn hình trống trơn hoặc bị đơ cứng.

#### **2\. Kịch bản Tiêu chí Nghiệm thu (Acceptance Criteria):**

* **AC 3.1: Tìm kiếm sách theo từ khóa có áp dụng Debounce**  
  * **Given:** Độc giả đã đăng nhập thành công và đang ở giao diện danh sách sách thư viện.  
  * **When:** Người dùng gõ nhanh từ khóa "Lập trình" vào thanh tìm kiếm.  
  * **Then:**  
    1. Trong suốt thời gian người dùng đang gõ, không có bất kỳ API Request nào được gửi đi dưới thanh Network của trình duyệt.  
    2. Sau khi người dùng gõ xong chữ cái cuối cùng và dừng lại đúng 300ms, hệ thống thực hiện gửi duy nhất **1 API Request** lên Dataverse với cú pháp truy vấn: GET /cr\_books?$filter=contains(cr\_title, 'Lập trình') or contains(cr\_isbn, 'Lập trình').  
    3. Giao diện hiển thị đúng các cuốn sách có tiêu đề chứa từ "Lập trình" (ví dụ: *"Lập trình React"*, *"Lập trình C\#"*).  
* **AC 3.2: Lọc danh mục sách theo thể loại kết hợp phân trang**  
  * **Given:** Thư viện đang có tổng cộng 30 cuốn sách thuộc thể loại "Công nghệ thông tin". Người dùng đang ở Trang 1 của giao diện Catalog.  
  * **When:** Người dùng chọn Thể loại là "Công nghệ thông tin" tại bộ lọc Dropdown, sau đó nhấn chuyển sang Trang 2\.  
  * **Then:**  
    1. Hệ thống hiển thị hiệu ứng Loading Shimmer trong thời gian tải dữ liệu.  
    2. API gửi đi yêu cầu truy vấn có chứa tham số bộ lọc thể loại kết hợp phân trang: GET /cr\_books?$filter=cr\_categoryid eq 'ID-THE-LOAI'&$top=12&$skip=12.  
    3. Giao diện hiển thị danh sách 12 cuốn sách tiếp theo thuộc thể loại Công nghệ thông tin.  
    4. Thanh phân trang phía dưới hiển thị đang ở Trang số 2/3.

### **4.4. MODULE 4: CHI TIẾT SÁCH & QUY TRÌNH ĐĂNG KÝ MƯỢN (BORROW FLOW)**

#### **1\. Ràng buộc dữ liệu & Logic xử lý hệ thống:**

* **Hạn mức mượn sách tối đa (Borrowing Quota):** Mỗi độc giả chỉ được phép mượn tối đa **3 cuốn sách cùng một lúc** trên toàn hệ thống. Con số này được tính bằng tổng số phiếu mượn của độc giả đó đang ở trạng thái Chờ duyệt (200000000) và Đang mượn (200000001).  
* **Kiểm tra tính khả dụng của sách:**  
  * Khi độc giả nhấn vào xem một cuốn sách, hệ thống phải thực hiện đếm số lượng bản sao vật lý của cuốn sách đó có trạng thái là Sẵn sàng (100000000).  
  * Nếu số lượng bản sao khả dụng là ![][image3] (tất cả các bản sao đều đang bị mượn, thất lạc hoặc bảo trì), hệ thống phải tự động vô hiệu hóa (disable) nút "Đăng ký mượn sách" và hiển thị cảnh báo đỏ: *"Hết sách khả dụng"*.  
* **Xác lập ngày hạn trả mặc định:** Ngày mượn mặc định là ngày hiện tại của hệ thống. Ngày hạn trả mặc định được tự động tính toán bằng công thức:  
  ![][image4]

#### **2\. Kịch bản Tiêu chí Nghiệm thu (Acceptance Criteria):**

* **AC 4.1: Đăng ký mượn sách thành công trong hạn mức**  
  * **Given:** Độc giả đã đăng nhập, hiện tại có tổng số sách đang mượn và chờ duyệt là 1 cuốn (chưa vượt quá hạn mức 3 cuốn). Cuốn sách "Lập trình React" đang có 2 bản sao vật lý ở trạng thái "Sẵn sàng".  
  * **When:** Độc giả bấm vào cuốn sách "Lập trình React" để mở popup Chi tiết sách, sau đó nhấn nút "Đăng ký mượn sách".  
  * **Then:**  
    1. Popup hiển thị một hộp thoại xác nhận thông tin mượn bao gồm: Tên sách, Ngày mượn (Hôm nay), Ngày hạn trả dự kiến (Hôm nay \+ 14 ngày).  
    2. Độc giả bấm xác nhận. Hệ thống tạo một bản ghi mới trong bảng cr\_BorrowRecord với cr\_status \= 200000000 (Chờ duyệt). Bản ghi tự động gán ID độc giả lấy từ Session đăng nhập lớp 2 của ứng dụng.  
    3. Popup đóng lại, hiển thị Toast thông báo thành công màu xanh lá: *"Gửi yêu cầu mượn sách thành công\! Vui lòng chờ thủ thư phê duyệt tại quầy."*  
* **AC 4.2: Chặn đăng ký mượn sách khi đã vượt quá hạn mức tối đa**  
  * **Given:** Độc giả đang có 2 cuốn sách đang mượn và 1 cuốn sách khác đang nằm trong danh sách chờ duyệt (Đã đạt hạn mức tối đa là 3 cuốn).  
  * **When:** Độc giả mở chi tiết một cuốn sách khác trên giao diện.  
  * **Then:**  
    1. Nút "Đăng ký mượn sách" hiển thị ở trạng thái bị khóa (disabled) hoàn toàn, không cho phép click chuột.  
    2. Một dòng cảnh báo màu đỏ hiển thị nổi bật ngay bên dưới: *"Bạn đã đạt hạn mức mượn tối đa 3 cuốn sách. Vui lòng hoàn thành việc trả sách để mượn cuốn sách mới."*

### **4.5. MODULE 5: PHÊ DUYỆT YÊU CẦU MƯỢN SÁCH (LIBRARIAN APPROVAL)**

#### **1\. Ràng buộc dữ liệu & Logic xử lý hệ thống:**

* **Bảo mật phân quyền màn hình:** Tab "Duyệt yêu cầu mượn" chỉ hiển thị khi tài khoản đăng nhập lớp 2 có vai trò là Librarian (300000000). Nếu một tài khoản Độc giả cố gắng mở tab này, hệ thống phải tự động hiển thị trang thông báo lỗi phân quyền *"403 Access Denied"*.  
* **Cơ chế khóa giao dịch (Transaction Integrity):** Khi thủ thư phê duyệt một phiếu mượn, hệ thống phải thực hiện đồng thời hai thao tác cập nhật dữ liệu:  
  1. Cập nhật trạng thái phiếu mượn cr\_BorrowRecord từ Chờ duyệt sang Đang mượn (200000001).  
  2. Cập nhật trạng thái bản sao sách vật lý tương ứng cr\_BookCopy từ Sẵn sàng sang Đang mượn (100000001).  
  * Nếu một trong hai thao tác trên gặp lỗi kết nối giữa chừng, toàn bộ giao dịch phải được khôi phục trạng thái ban đầu (Rollback) để tránh trường hợp phiếu mượn được duyệt nhưng sách vật lý vẫn báo sẵn sàng trong kho.

#### **2\. Kịch bản Tiêu chí Nghiệm thu (Acceptance Criteria):**

* **AC 5.1: Thủ thư phê duyệt yêu cầu mượn sách thành công**  
  * **Given:** Thủ thư đã đăng nhập và đang xem giao diện "Yêu cầu chờ duyệt". Có một yêu cầu mượn sách của độc giả "Nguyễn Văn A" đối với bản sao sách có mã vạch BC-1002 (trạng thái bản sao hiện tại là "Sẵn sàng").  
  * **When:** Thủ thư nhấn nút "Duyệt" trên dòng yêu cầu mượn đó.  
  * **Then:**  
    1. Hệ thống gửi đồng thời yêu cầu cập nhật lên Dataverse.  
    2. Bản ghi phiếu mượn chuyển trạng thái thành Đang mượn.  
    3. Bản ghi bản sao sách BC-1002 chuyển trạng thái thành Đang mượn.  
    4. Yêu cầu mượn biến mất khỏi danh sách chờ duyệt hiện tại của thủ thư.  
    5. Hiển thị Toast thông báo thành công: *"Đã phê duyệt và bàn giao sách thành công\!"*  
* **AC 5.2: Thủ thư từ chối yêu cầu mượn sách**  
  * **Given:** Có một phiếu mượn ở trạng thái "Chờ duyệt" của độc giả "Nguyễn Văn A".  
  * **When:** Thủ thư nhấn nút "Từ chối", hệ thống hiển thị một hộp thoại yêu cầu nhập lý do từ chối. Thủ thư nhập lý do *"Sách bị hư hỏng đột xuất"* và nhấn xác nhận.  
  * **Then:**  
    1. Trạng thái của phiếu mượn chuyển sang Từ chối (200000003). Trường ghi chú cr\_notes được cập nhật nội dung lý do từ chối.  
    2. Trạng thái của bản sao sách vật lý vẫn giữ nguyên là Sẵn sàng (100000000).  
    3. Phiếu mượn biến mất khỏi danh sách chờ duyệt.

### **4.6. MODULE 6: QUY TRÌNH NHẬN SÁCH TRẢ & XỬ LÝ PHẠT TRỄ HẠN (RETURN & FINE FLOW)**

#### **1\. Ràng buộc dữ liệu & Logic xử lý hệ thống:**

* **Tự động truy xuất phiếu mượn qua mã vạch:**  
  * Thủ thư nhận sách trả bằng cách nhập trực tiếp mã vạch dán trên sách vật lý vào ô tìm kiếm hoặc dùng camera quét mã.  
  * Hệ thống thực hiện tìm kiếm bản sao sách tương ứng, sau đó tự động truy vấn tìm ra duy nhất **Phiếu mượn đang hoạt động** (cr\_status \= Đang mượn hoặc Trễ hạn) liên kết với mã vạch bản sao đó.  
* **Thuật toán tự động tính toán trễ hạn và phí phạt:**  
  * Ngay khi tải được thông tin phiếu mượn lên màn hình, hệ thống lấy ngày giờ hiện tại làm ngày trả thực tế và so sánh với ngày hạn trả (cr\_duedate).  
  * Nếu ngày hiện tại muộn hơn ngày hạn trả, hệ thống tính toán số ngày trễ hạn theo công thức:  
    ![][image5]  
    *(Trong đó kết quả số ngày trễ được làm tròn lên thành số nguyên dương gần nhất).*  
  * Số tiền phạt được tính toán theo công thức:  
    ![][image6]  
  * Giá trị phí phạt tối đa được khống chế không vượt quá mức trần cấu hình là ![][image7] để đảm bảo quyền lợi độc giả.  
* **Cơ chế chốt chặn thu tiền phạt (Fine Gatekeeper):**  
  * Nếu phí phạt phát sinh ![][image8], nút "Xác nhận hoàn thành trả sách" bắt buộc phải hiển thị ở trạng thái bị khóa (disabled).  
  * Hệ thống hiển thị một Checkbox bắt buộc: *"Xác nhận đã thu đủ số tiền \[X\] VND tiền phạt trễ hạn từ độc giả"*.  
  * Chỉ khi thủ thư tích chọn vào Checkbox này, nút "Xác nhận hoàn thành trả sách" mới chuyển sang trạng thái kích hoạt (enabled).

#### **2\. Kịch bản Tiêu chí Nghiệm thu (Acceptance Criteria):**

* **AC 6.1: Nhận trả sách đúng hạn và không phát sinh phí phạt**  
  * **Given:** Thủ thư đang ở màn hình "Xử lý trả sách". Độc giả mang trả cuốn sách có mã vạch BC-2005 đúng hạn (Ngày hạn trả trên phiếu là 2026-06-01, ngày hiện tại thực hiện trả sách là 2026-05-25).  
  * **When:** Thủ thư nhập mã vạch BC-2005 vào ô tìm kiếm và bấm nút "Kiểm tra".  
  * **Then:**  
    1. Hệ thống tìm thấy thông tin phiếu mượn hợp lệ và hiển thị thông tin độc giả mượn sách.  
    2. Trường số ngày trễ hạn hiển thị giá trị: *"Đúng hạn"*.  
    3. Trường số tiền phạt hiển thị giá trị: *"0 VND"*.  
    4. Không hiển thị Checkbox xác nhận thu tiền phạt trễ hạn.  
    5. Nút bấm "Xác nhận hoàn thành trả sách" hiển thị ở trạng thái kích hoạt (enabled). Thủ thư bấm nút, phiếu mượn đổi trạng thái sang Đã trả, bản sao sách quay về trạng thái Sẵn sàng.  
* **AC 6.2: Nhận trả sách trễ hạn và bắt buộc thu phí phạt**  
  * **Given:** Độc giả mang trả cuốn sách có mã vạch BC-3009 bị trễ hạn (Ngày hạn trả ghi trên phiếu là 2026-05-20, ngày hiện tại trả sách là 2026-05-25 \- trễ hạn 5 ngày).  
  * **When:** Thủ thư nhập mã vạch BC-3009 và nhấn "Kiểm tra".  
  * **Then:**  
    1. Hệ thống hiển thị thông tin phiếu mượn.  
    2. Trường số ngày trễ hiển thị màu đỏ đậm cảnh báo: *"Trễ 5 ngày"*.  
    3. Trường số tiền phạt tự động tính toán hiển thị: *"25,000 VND"*.  
    4. Nút bấm "Xác nhận hoàn thành trả sách" hiển thị ở trạng thái bị khóa (disabled), không cho phép click.  
    5. Hiển thị Checkbox yêu cầu: *"Xác nhận đã thu đủ số tiền 25,000 VND tiền phạt từ độc giả"*.  
    6. Thủ thư tích chọn vào Checkbox. Nút "Xác nhận hoàn thành trả sách" lập tức chuyển sang trạng thái hoạt động (enabled).  
    7. Thủ thư bấm nút. Phiếu mượn chuyển trạng thái sang Đã trả, trường số tiền phạt ghi nhận giá trị 25000, bản sao sách quay về trạng thái Sẵn sàng.

## **5\. DANH MỤC LỖI HỆ THỐNG & KỊCH BẢN KIỂM THỬ KHẢ NĂNG CHỊU LỖI (FAULT TOLERANCE)**

Để viết kịch bản automation test toàn diện, bộ phận kiểm thử cần mô phỏng được các kịch bản lỗi mạng và lỗi hệ thống từ phía server để xem ứng dụng xử lý như thế nào.

### **5.1. Bảng mã lỗi phản hồi từ API Dataverse (Error Catalog)**

Khi Frontend gửi request lên Dataverse, hệ thống có thể trả về các lỗi sau. Ứng dụng React phải có logic bắt lỗi (Try-Catch) và hiển thị thông báo tương ứng đúng như mô tả:

| Mã lỗi HTTP | Mã lỗi nghiệp vụ | Mô tả nguyên nhân | Hành động xử lý của React UI |
| :---- | :---- | :---- | :---- |
| **400 Bad Request** | LIMIT\_EXCEEDED | Độc giả cố mượn sách vượt quá hạn mức 3 cuốn | Hiển thị Toast cảnh báo đỏ: *"Bạn đã mượn tối đa 3 cuốn sách. Vui lòng trả sách trước khi mượn mới."* |
| **404 Not Found** | BOOK\_NOT\_AVAILABLE | Cuốn sách hoặc bản sao không còn tồn tại trong kho | Hiển thị Toast lỗi: *"Quyển sách này hiện không khả dụng trong hệ thống."* |
| **401 Unauthorized** | AUTH\_FAILED | Đăng nhập lớp 2 sai email hoặc mật khẩu | Hiển thị thông báo lỗi màu đỏ trên form đăng nhập: *"Email hoặc mật khẩu không chính xác."* |
| **403 Forbidden** | ACCOUNT\_LOCKED | Tài khoản bị vô hiệu hóa (cr\_isactive \= false) | Chặn đăng nhập, hiện thông báo: *"Tài khoản của bạn đã bị khóa. Vui lòng liên hệ thủ thư."* |
| **500 Server Error** | DATABASE\_TIMEOUT | Mất kết nối mạng hoặc máy chủ Dataverse bị sập | Hiển thị Banner lỗi đầu trang: *"Không thể kết nối đến máy chủ Dataverse. Vui lòng kiểm tra lại mạng."* |

### **5.2. Kịch bản Kiểm thử Khả năng Chịu lỗi mạng (Network Disruption Testing)**

* **Given (Môi trường):** Thủ thư đang thực hiện thủ tục duyệt mượn sách. Trình duyệt bị ngắt kết nối mạng đột ngột ngay sau khi thủ thư bấm nút "Phê duyệt" (Mô phỏng bằng cách block request API đến Dataverse).  
* **When (Hành động):** Thủ thư click chuột vào nút "Phê duyệt".  
* **Then (Kết quả kỳ vọng):**  
  1. Ứng dụng React không bị treo cứng (freeze) hay hiển thị màn hình trắng lỗi (White Screen of Death).  
  2. Hệ thống chờ phản hồi API quá 10 giây (timeout) sẽ tự động hủy yêu cầu gửi đi.  
  3. Hiển thị một Toast thông báo lỗi màu đỏ nổi bật ở góc màn hình: *"Lỗi kết nối mạng: Không thể gửi yêu cầu phê duyệt đến máy chủ. Vui lòng kiểm tra kết nối internet và thử lại."*  
  4. Nút bấm "Phê duyệt" khôi phục lại trạng thái ban đầu để người dùng có thể bấm lại khi có mạng.

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAWCAYAAACosj4+AAADPklEQVR4Xs1VPWgVQRB+hwoRFQUTn753d7uXVwRRsLiYKqCFigFjkUYhpaAhiI1CmvRiJxKxESSVjY1IRMQikMYfUCwUG8GkEREiCFrY6Pftz+3k7l3yAhYZmNzuzDcz387O2zQaG0lUNqwvEh7W3a12uckCVuqD6j1SalCbJdQzlMAuTah0aL2Ea8gJYJZlTcguarAGfJ7nO9I0PZLpbERr3ScxMlG73d4P/4kkSVp0SHKC/zb4O8g3OjAwsLuAIHBflukRpdQd6FcAcqqL938aKlWH4X+ZKnU9VellYF4h4XCoEBnCwM3C9xh5L2J9X6n0Lu22mql3kIpcC8DdxHcSugSdsIWUugSdht6A/qoSajTiON4J3xPoVZH4LMi97XQ6B6i0Ie40SLxjp0XcU2CnXFgEzG0q7HPc05jEyVHsPxjEliPkBaBxS0jlVDFa9OXwfcN31Nuw5xV+B4ExasMWewDbI6y3CxxH4QXnMo6TNtZfnE56TKvV6g+EXOVASHTICewT3idsh9ChZczTDHVoaGgP9kvoxjz9/kCImQF2mfgkiY/j+5vKeh7FoYZt0YVQokqHhNMnNT5vw7AaQmZw7fCavSdUiv2Jazzmavyl4hDj9JPSWkK9dIhJU9GhyBLiyXWm56nsgN+H/lhCaZFXBUKmQ1YKQqU56Z0Qbe7K2BFqQch0yL43lNBdk3cdQmkdoeqVKTFDPsYTkjOkxAx5cYTcDCVhhsyVuRnqr8yQI+S6UO4Q9whYxfeUt5mZUOoHfrLnqUjuf2UL2r/i5mo5X2qRXcAzUPzKgLlS5NJZEx367PdGunbIHCAy7wn8z5R/h2DnO4T9exBrUmmWNu5tnApxiMQh5qg4/BwPQSM6x3fok6mHIZxCsRWA/ih7v6uuGyuyI+jCMOwfUfQC9KTW2WvEjJkk7h7d/7p7wD2MUQS4W1wPDg7utYgI9TJFhbwB9hrmMwfuOfbTW49QEJfRXVGxd+J3COyzZIwWc1KGw6dR6BwOq7kv0roPleT5zxl6JhDeSGQmKZK/kDq4lIJ/TQ4nNWYpdQnKFYS5vPK7So6epRLpHrzyESWuEiPhwinCK76qt0vW/y1dSvwDu+QSB8ZIwwkAAAAASUVORK5CYII=>

[image2]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAWCAYAAACosj4+AAADy0lEQVR4Xs2VTahNURTH7+lRhCSe67137tn73Bs3SXjXx0Q+CpGPgclTylDSS2JgIikDA0YMlJQMJDGRSBgoE18pipQUEqEo5U2k5/ffZ597zj33PFIGVv3v3Wut/1pnrbX3PqcSVAqSM+R9bu0NXTE5+Z2v3Bl0mvMP+isZo7hML3pKpIsSlNicyFruKZU2vdBtUcZwlppbrdb4Wq22OI7jpb29vZOFzJuNo9UaHB9F0bzYxkuttRMyTpvipF5vTMW/knzVvL3w+ACOJd/yjlwqxBhzC+wDl4yJRoTImN0KSpPgmwvugf0k2QnuK7adCBmkMfwH8V3hfzu4Co6r4YQRVGJrZwnYr8E7ashlY/sUfWNlYGBgOtXdDMNwfjoHHEc8fhKwVknwT/TJh9MeiVuP/rjRaMwUxMO2KzLRW+yxOMrP+iH2beorDGsTafSqYCJzAco48Vivhvfi/yuIB7ZYfAe3q9XqJAVpTwVsP8AJBTheZD7KnhaEby6JP2PfICheecCd3Bkch35Z0JoztYCYbw5RdMBzlL8O50NFgXR0FMOOiloM3JlaIkAYSQvif6sKV2FpEs5ZH4nfKLGA3+mFgjS1c9he6YDD28x6VOC57YIUC96kupNc58NCpC0z2jLXgR7oCsrxXBJwRmg250zh/25HQYEmFGlC4vXVauES8urCjJROqCh0Y3G89PC3I0gKilSQyU0omYgmIMgWW3sY+7P+/v4Z0jl7A+ivwXsmZOr1+lST3FTBTV9SC2tb0EcTzbfcEDkyt0h+WNAVTgnZhDoLUudZQUGa4zr2YxQzW3n0cL+VfYoLeVUI6M/xD9HEMnbiFPqn9jZpEhhOgmFXQYKe5pzmFC1N6RlKCkrPUGqH3iMe75fNOjd+y/w2pk+sVHQJ2MJ1cFaAptGWOTdHmUr3tg+2Fx1sKt+jtUlu4xc4a1ICSRZg+6pxC7KxJYSY3XqYePCnwXnoGvWB5F0n4NuEGniebvU7+QMSDFsbP2Csp00OjPKmJuOS8B4i6IafoBObvIee8BmpCrL5rf2Jb5XnDInD+yiUntxqc0fw9unaHeLOchxOpV1+Y6yjxl/HHH6ocjdCV1Sy7xQ6ZGO7ioepiQ1pgX5rFxmdGaYNDrF+RLMLMw5F69MDiL8ItsE5Dy7o+/f/FVQu6ZnuFhJMoCAVI5R+7XW1/TlZnH1UvTNbBTTFl95sIo9te92v/yktodT4BymJ6awlL0W9VJIJ5an5hF3JE3qmjyX/hOMJv6NkkiuwEPFX8SVKQf5QUHtCY2XpLDRH75JfvOwsm8Y2f3YAAAAASUVORK5CYII=>

[image3]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAaCAYAAACO5M0mAAABT0lEQVR4XpWQv07EMAzGWyEmTmK5UFQaOykjTBQ2ZrZbWO8BkBhuuIVHYGXgBXgIFsRQiZEZiQWJp2CFz0napn9O4qy6beyfP8dOErHUvb3Jfzh34TQcutfYmlyvqmeDNsOuo9Zjxf+DO4XWx8R0Ka6UmnWpABprDpn5mYnumXjpnOmNmK9jMIXCA8BHFwmttdaniH0gd+JYXRRHUPiGwrJpJJbn+VxA5NauEve6wOGHiBfxMHJHgLUx5slV4l4LgL8CxopKzWe4Yw34NcsO9jzIApIHB4oQqaUoEWCTogNZQLUF6IZhGWa6tR9G9hXWY4y9iae21mQY5gsCd+3CZdnjhRey8E9ZfNvJWosYvaN6Ba/E0eEFwVuP+MdZVZ3tovocfiVeluV+SAW59uu7TlujGIg+GAej1mOLM9uAk7GN1eEe7X3bnx4wOE4qpskfEx1B66fVB3gAAAAASUVORK5CYII=>

[image4]: <data:image/png;base64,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>

[image5]: <data:image/png;base64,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>

[image6]: <data:image/png;base64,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>

[image7]: <data:image/png;base64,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>

[image8]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAZCAYAAABQDyyRAAACkklEQVR4XqVVsYoUQRCdZTGQOxXxxsHdne6ZZWEDRcQVDg+FC+5CMZUzFBMRhBP8AzHfHzj8ggs1FC8R7iLB0MCP2MTIVzPd09Xd1bMu96CY3nqvqquqe2azrMPAe3Rr/tsglFwKLoGQam0BAplAv7Jh+yUcKaVLk1KESOoShOCWpyEIGbxC5QQxeGO9Skbmeb5NVlX1vlLq7mKxuCLpfCQJh0gSFzZQWr/RWp+1pl7i+V4rfVFV1QMmc8sOki9AJLlsAWY0Q5cg3CLewXMENDZ7DPtTluU9MuMm/1vYtx0ci/U1QFW7qPILzuldcbvY8jKmNhVcrIAldT6fz6+RWQb5n8C/wvPASA3V8oO6ru9DcIpilqPRqOxEEDidUABDvpNvU5dk9hKSn6KUVgvkXoE77nJJ6Whz08UpGW7xbiQNurZAEwVifiupAEUFaCrgY6v2osNUWTabza6TIfADEp5VdfUc7mFDJqaBi3aHzj89Ab3CkX8WQnk6M3KGh7ioCD6C/UJBhwGd2Rg7gbAAApvAstsg3MgDkbCiKLYQ9AqVf4e94B+UMJ42xDm3dwD3gczqWAHHQViIQTYej28h4JOxrwjag3voTyfcvgV1CDvHyG+SWR3WB/D/9d4CDjPCuVL6BKITWpN5Ag/c4dZlOXmqpe+Aar4DP6bT6Y0w1xBj26NOqWPqvvGaIwi7juqIMdD05cMUyHBs+1qp11Vd/ey+hDZJczZaHUJ4NJlMrv5Pdgd5AnaN6RVkaOoZJvGovTs9G6SpNMMRqdgEQ7eIJNHDcESqTQtowNkuAfu9JryF0bD4DdPEbOwhyF5CmlmHsNQoE/9j8v3uEb8pLibmhGSiS8CGr2dSILe0IfwC+rJx7h/gPGzYbxBAwgAAAABJRU5ErkJggg==>