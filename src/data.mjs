// Course catalog, station topics and question bank transcribed from Lumina Uni Figma.
export const catalog = [
 ['GN101','Giải tích ứng dụng',1,0,['Hàm số & giới hạn','Đạo hàm','Tích phân & tối ưu']],
 ['GN102','Lập trình Python cơ bản',1,1,['Biến & kiểu dữ liệu','Rẽ nhánh & vòng lặp','Hàm & cấu trúc dữ liệu']],
 ['GN103','Tiếng Anh học thuật 1',1,2,['Đọc hiểu & ý chính','Từ vựng học thuật','Tóm tắt & trích dẫn']],
 ['GN104','Kỹ năng số & Dữ liệu',1,1,['Chất lượng dữ liệu','Bảng tính & biểu đồ','An toàn & đạo đức']],
 ['DS105','Đại số tuyến tính',2],['DS106','Xác suất & Suy luận',2],['CS225','Hệ thống SQL & CSDL',2],['GN108','Tiếng Anh học thuật 2',2],
 ['DA205','Phân tích dữ liệu & OLS',3,0,['Khám phá & Ngoại lai','Hồi quy OLS & R²','SQL cho Nhà phân tích']],
 ['DS202','Trực quan hóa dữ liệu',3,0,['Chọn biểu đồ','Mã hóa thị giác','Dashboard & kể chuyện']],
 ['DS208','Kỹ thuật xử lý dữ liệu lớn',3,1,['Phân vùng & phân tán','ETL & batch','Streaming & độ tin cậy']],
 ['DS212','Tối ưu hóa ứng dụng',3,0,['Mục tiêu & ràng buộc','Gradient descent','Nghiệm & hội tụ']],
 ['DS220','Học máy nền tảng',4],['DS225','Kho dữ liệu & ETL',4],['DS230','Thử nghiệm A/B',4],['DS235','Phân tích chuỗi thời gian',4],
 ['DS301','Học sâu cơ bản',5],['DS305','Xử lý ngôn ngữ tự nhiên',5],['DS310','Data Governance',5],['DS315','Cloud Data Platform',5],
 ['DS320','MLOps & Triển khai mô hình',6],['DS325','Phân tích dữ liệu kinh doanh',6],['DS330','Hệ khuyến nghị',6],['DS335','Chuyên đề tự chọn 1',6],
 ['DS401','Tư vấn chiến lược dữ liệu',7],['DS405','Đạo đức AI & Quyền riêng tư',7],['DS410','Chuyên đề tự chọn 2',7],['DS415','Đồ án chuyên ngành',7],
 ['DS490','Thực tập phân tích dữ liệu',8],['DS499','Khóa luận tốt nghiệp KHDL',8]
];
const bank={
 GN101:[
 [['Giới hạn của 2x+1 tại x=3?',['5','7','6','9'],1,'Hàm liên tục nên thay x=3.'],['f(4) nếu f(x)=x^2?',['8','4','16','12'],2,'4 nhân 4 bằng 16.']],
 [['Đạo hàm x^2?',['x','2x','2','x^3'],1,'Quy tắc lũy thừa.'],['Đạo hàm 3x+5?',['5','3x','3','0'],2,'Hệ số góc là 3.']],
 [['Tích phân x từ 0 đến 2?',['4','1','2','0'],2,'Thay cận vào x^2/2.'],['(x-2)^2 nhỏ nhất tại x bằng?',['0','2','-2','4'],1,'Bình phương bằng 0 khi x=2.']]],
 GN102:[
 [['7 // 2 bằng?',['3.5','3','1','4'],1,'// lấy phần nguyên.'],["Kiểu của '5'?",['int','float','str','bool'],2,'Dấu nháy tạo chuỗi.']],
 [['range(3) sinh?',['1,2,3','0,1,2','0,1,2,3','3'],1,'Dừng trước 3.'],['Nhánh chạy khi if sai?',['if','else','import','def'],1,'else xử lý trường hợp còn lại.']],
 [['[10,20,30][1]?',['10','20','30','1'],1,'Chỉ số 1 là phần tử thứ hai.'],['Lệnh trả giá trị?',['print','return','break','import'],1,'return trả về nơi gọi.']]],
 GN103:[
 [['Tìm ngày tháng trong văn bản dùng?',['Skimming','Scanning','Paraphrasing','Summarizing'],1,'Scanning tìm thông tin cụ thể.'],['Topic sentence nêu?',['Số liệu phụ','Ý chính đoạn','Tên người đọc','Mọi nguồn'],1,'Câu chủ đề định hướng đoạn.']],
 [['Từ biểu thị tương phản?',['Therefore','However','Moreover','For example'],1,'However biểu thị đối lập.'],['Từ chỉ kết quả?',['Although','However','Therefore','Whereas'],2,'Therefore nối nguyên nhân và kết quả.']],
 [['Diễn đạt lại ý tác giả cần?',['Không cần nguồn','Ghi nguồn','Chép nguyên văn','Xóa tên'],1,'Ý tưởng vay mượn cần ghi nguồn.'],['Tóm tắt ưu tiên?',['Mọi chi tiết','Ý chính','Cảm xúc','Sao chép'],1,'Tập trung ý chính.']]],
 GN104:[
 [['Phát hiện mã trùng, nên?',['Xóa tất cả','Kiểm tra nguồn và khóa','Đổi mã tùy ý','Bỏ qua'],1,'Xác minh trước xử lý.'],['Ô trống luôn bằng 0?',['Có','Không','Chỉ CSV','Chỉ Excel'],1,'Missing khác 0.']],
 [['Biểu đồ xu hướng theo tháng?',['Tròn','Đường','Logo','Bản đồ'],1,'Đường thể hiện biến động thời gian.'],['Hàm trung bình?',['SUM','COUNT','AVERAGE','MAX'],2,'AVERAGE tính trung bình.']],
 [['Biện pháp tăng bảo mật?',['Chung mật khẩu','MFA','Tắt khóa','Chia sẻ OTP'],1,'MFA thêm lớp xác thực.'],['Trước khi chia sẻ dữ liệu cá nhân?',['Công khai tất cả','Kiểm tra quyền và tối thiểu hóa','Bỏ nguồn','Đổi màu'],1,'Giảm dữ liệu nhạy cảm và kiểm tra quyền.']]],
 DA205:[
 [['Biểu đồ nào giúp phát hiện điểm ngoại lai nhanh nhất?',['Boxplot','Pie chart','Gauge chart','Logo'],0,'Boxplot đánh dấu các điểm nằm ngoài hàng rào 1,5 × IQR.']],
 [['R² = 0.88 có ý nghĩa gì?',['Sai số là 88%','Mô hình giải thích 88% phương sai biến y','Hệ số góc bằng 0.88','Dữ liệu có 88 dòng'],1,'R² = 0,88 nghĩa là mô hình giải thích 88% biến thiên của y trên dữ liệu đang xét.'],['Nếu y = 2x + 1 và x tăng thêm 3 thì y tăng bao nhiêu?',[],'6','Δy = hệ số góc × Δx = 2 × 3 = 6.','fill']],
 [['Sắp xếp thứ tự chạy câu lệnh SQL:',['HAVING','SELECT','FROM','GROUP BY','WHERE'],['FROM','WHERE','GROUP BY','HAVING','SELECT'],'FROM → WHERE → GROUP BY → HAVING → SELECT. Hàm tổng hợp được đánh giá sau khi lọc dòng.','order']]],
 DS202:[
 [['Biểu đồ cho hai biến định lượng?',['Pie','Scatter','Logo','Gauge'],1,'Scatter biểu diễn cặp giá trị.'],['Biểu đồ phân bố biến liên tục?',['Histogram','Pie','Map','Logo'],0,'Histogram gom theo khoảng.']],
 [['Trục giá trị biểu đồ cột thường bắt đầu?',['Min bất kỳ','0','100','Trung vị'],1,'Mốc 0 hỗ trợ so sánh trung thực.'],['Màu tốt nhất dùng để?',['Trang trí','Mã hóa nhóm có nghĩa','Bỏ nhãn','Che dữ liệu'],1,'Màu phục vụ thông tin.']],
 [['Bộ lọc cần ghi rõ?',['Font','Phạm vi và thời gian','Màu nền','Số hình'],1,'Cho biết dữ liệu đang lọc.'],['Biểu đồ tốt trả lời?',['Câu hỏi phân tích','Mọi câu hỏi','Màu đẹp','Tên người lập'],0,'Mỗi biểu đồ cần mục tiêu.']]],
 DS208:[
 [['Phân vùng giúp?',['Xóa nguồn','Xử lý song song','Bỏ khóa','Tăng trùng'],1,'Các phần xử lý đồng thời.'],['Data skew là?',['Mã hóa','Tải phân bố không đều','Dòng giống nhau','Thiếu font'],1,'Một số partition quá lớn.']],
 [['Transform làm gì?',['Trích xuất','Chuẩn hóa/biến đổi','Chỉ lưu','Đăng nhập'],1,'Transform biến đổi dữ liệu.'],['Batch phù hợp với?',['Báo cáo cuối ngày','Cảnh báo mili giây','Mật khẩu','Màu'],0,'Batch xử lý theo đợt.']],
 [['Checkpoint dùng để?',['Tăng màu','Lưu trạng thái phục hồi','Xóa log','Vẽ biểu đồ'],1,'Checkpoint hỗ trợ khôi phục.'],['Idempotency tránh?',['Đọc dữ liệu','Tác dụng phụ trùng','Mọi lỗi mạng','Phân vùng'],1,'Lặp vẫn cho kết quả mong muốn.']]],
 DS212:[
 [['Nghiệm khả thi phải?',['Thỏa mọi ràng buộc','Bằng 0','Duy nhất','Bất kỳ'],0,'Miền khả thi thỏa ràng buộc.'],['Hàm mục tiêu biểu thị?',['Mã SV','Đại lượng cần min/max','Tên biến','File'],1,'Đại lượng cần tối ưu.']],
 [['Gradient descent cập nhật?',['Cộng gradient','Trừ theo learning rate','Nhân 0','Không đổi'],1,'Đi xuống hàm mục tiêu.'],['f=x^2, x=4, learning rate=0,1, x mới?',['4,8','3,2','0,8','8'],1,'4-0,1*8=3,2.']],
 [['Điều kiện dừng hợp lý?',['Lặp vô hạn','Dưới ngưỡng hoặc max iterations','Đổi màu','Xóa dữ liệu'],1,'Kiểm soát hội tụ và chi phí.'],['Cực tiểu cục bộ luôn toàn cục?',['Có','Không','Chỉ 2 biến','Chỉ Python'],1,'Hàm không lồi có thể nhiều cực tiểu.']]]
};
const lecturerIds=['GV-DS01','GV-DS02','GV-ENG01'];
export const initialUsers=[
 {id:'LIU260211',name:'Lê Minh Khang',email:'khang.lm@lumina.edu.vn',role:'student',major:'KHDL',officialSemester:1},
 {id:'GV-DS01',name:'TS. Nguyễn Phương Linh',email:'linh.np@lumina.edu.vn',role:'lecturer',major:'KHDL'},
 {id:'GV-DS02',name:'TS. Vũ Đức Mạnh',email:'manh.vd@lumina.edu.vn',role:'lecturer',major:'KHDL'},
 {id:'GV-ENG01',name:'Giảng viên tiếng Anh',email:'gv.anh@lumina.edu.vn',role:'lecturer',major:'KHDL'},
 {id:'LIU-AD01',name:'TS. Hoàng Minh Đức',email:'duc.hm@lumina.edu.vn',role:'admin',major:'KHDL'}
];
export const defaultPolicy={provider:'Local',model:'Ngân hàng câu hỏi dự phòng',reinforce:75,challenge:90,placementLow:60,placementHigh:90,dailyGoal:50,maxHearts:5,restoreCost:50,qaFileMB:2,qaEnabled:true,stationXp:20,stationGems:10,assessmentXp:30,assessmentGems:40};
export const initialMajors=[{code:'KHDL',name:'Khoa học Dữ liệu Ứng dụng',faculty:'Khoa Khoa học Dữ liệu',active:true},{code:'KTPM',name:'Kỹ thuật Phần mềm',faculty:'Khoa Công nghệ thông tin',active:true},{code:'FIN',name:'FinTech',faculty:'Khoa Tài chính',active:true},{code:'UXD',name:'UX Design',faculty:'Khoa Thiết kế',active:true}];
export function question(row,course,station,i){const [stem,options,answer,explanation,type='choice']=row;return {id:`${course}-${station}-${i+1}`,course,station,stem,options,answer,explanation,type};}
export function makeCourses(){return catalog.map(([code,name,semester,gv,topics])=>({code,name,semester,major:'KHDL',lecturer:lecturerIds[gv]||null,published:!!topics,urgent:false,version:1,stations:(topics||[]).map((topic,i)=>{const id='s'+(i+1);return {id,topic,enabled:true,prerequisites:i?['s'+i]:[],questionCount:bank[code][i].length,adaptiveCount:2,knowledge:bank[code][i].map(q=>q[3]).join(' '),source:'Khung tri thức cơ sở v1.0',versions:[{version:1,questions:bank[code][i].map((r,j)=>question(r,code,id,j)),created:'Khởi tạo',status:'published'}],activeVersion:1,questionDraft:null,supplement:{draft:{content:'',files:[],level:'Cơ bản',outcome:topic,saved:false},published:null,history:[]}}})}));}
const specialDA=[
 ['DA205','s1','IQR được tính như thế nào?',['Q3 - Q1','Q1 + Q3','Trung bình - trung vị','Max + Min'],0,'IQR là Q3 trừ Q1.'],
 ['DA205','s2','OLS tối thiểu hóa đại lượng nào?',['Tổng bình phương phần dư','Tổng giá trị y','Số bản ghi','Tổng hệ số'],0,'OLS tối thiểu hóa tổng bình phương phần dư.'],
 ['DA205','s3','Mệnh đề nào lọc theo AVG(score) >= 8 sau GROUP BY?',['WHERE','ORDER BY','HAVING','FROM'],2,'HAVING lọc nhóm sau GROUP BY.'],
 ['DA205','s2','R² = 0,90 nghĩa là gì trên tập dữ liệu đang xét?',['90% phương sai y được giải thích','Độ dốc bằng 0,90','Có 90 ngoại lai','Sai số luôn 90%'],0,'R² đo tỷ lệ phương sai được mô hình giải thích.']
];
export function placementBank(semester){const spec=semester===1?[['GN101',0,1,2,0],['GN102',0,1,2,0],['GN104',0,1,2,0],['GN103',0,1,2]]:semester===3?[['DS202',0,1,2,0],['DS208',0,1,2,0],['DS212',0,1,2]]:[];const out=semester===3?specialDA.map(([c,s,...q],i)=>question(q,c,s,i)):[];for(const [c,...ss]of spec){ss.forEach((s,i)=>out.push(question(bank[c][s][i===3?1:0],c,'s'+(s+1),i+4)));}return out.map((q,i)=>({...q,id:`HK${semester}-Q${i+1}`}));}
export const roleLabel={student:'Sinh viên',lecturer:'Giảng viên',admin:'Admin'};
