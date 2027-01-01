"""End-to-end checks of built static demo; requires Python Playwright and Chromium."""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright, expect
import os, json
ROOT = Path(__file__).resolve().parent.parent
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(QuietHandler,directory=str(ROOT/'dist')))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
qa=ROOT/'qa';qa.mkdir(exist_ok=True)
passed=[];errors=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or ('/usr/bin/chromium' if Path('/usr/bin/chromium').exists() else None),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':1440,'height':1000});page.set_default_timeout(7000)
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.on('dialog',lambda dialog:dialog.accept())
    def btn(text): return page.get_by_role('button',name=text,exact=True)
    def click(text): btn(text).click()
    def field(name,value): page.locator(f'[name="{name}"]').fill(value)
    def nav(text): page.locator('nav').get_by_role('button',name=text,exact=True).click()
    def check(label,fn):
        fn();passed.append(label);print('PASS',label,flush=True)
    def login(email,password='Lumina@123'):
        field('email',email);field('password',password);click('Đăng nhập');expect(page.get_by_role('heading',name='Chào mừng bạn!',exact=True)).to_have_count(0)
    def logout():
        if btn('Thoát').count(): click('Thoát')
        else: click('Đăng xuất')
        expect(page.locator('h1')).to_have_text('Chào mừng bạn!')
    def assert_title(title): expect(page.get_by_role('heading',name=title,exact=True)).to_be_visible()
    def assessment(h):
        page.locator('[name=semester]').select_option(str(h));click('Bắt đầu đánh giá');expect(btn('Nộp bài đánh giá')).to_be_disabled()
        page.locator('button[data-action=assessmentAnswer]').first.click();click('Câu tiếp');click('Tạm dừng');click('Tiếp tục đánh giá');expect(page.get_by_text('Đã trả lời 1/15 · Câu 2/15')).to_be_visible()
        for i in range(1,15):
            page.locator('button[data-action=assessmentIndex]').nth(i).click();page.locator('button[data-action=assessmentAnswer]').first.click()
        click('Nộp bài đánh giá');assert_title('Kết quả đánh giá năng lực');expect(page.get_by_text('Xem lại 15 câu')).to_be_visible()
    def open_course(code):
        page.locator(f'button[data-action=go][data-page=course][data-code="{code}"]').first.click()
    def start_station(code,id='s1'):
        page.locator(f'button[data-action=stationStart][data-code="{code}"][data-id="{id}"][data-kind=standard]').click()
    def answer(i):page.locator('button[data-action=selectAnswer]').nth(i).click();click('Kiểm tra')
    page.goto(url);expect(page.locator('h1')).to_have_text('Chào mừng bạn!')
    check('Login student and default HK1',lambda:login('khang.lm@lumina.edu.vn'))
    check('HK1: 15 questions, incomplete submit disabled and resume saved position',lambda:assessment(1))
    def station_pause():
        nav('Học tập');open_course('GN101');start_station('GN101');answer(1);click('Tiếp tục');click('Tạm dừng');start_station('GN101');expect(page.get_by_text('Câu 2/2',exact=False)).to_be_visible();answer(2);click('Hoàn thành lượt học');assert_title('Hoàn thành lượt học!');expect(page.get_by_text('+20 XP',exact=True)).to_be_visible();page.screenshot(path=str(qa/'student-result-hk1.png'))
    check('HK1 station pause/resume and result reward',station_pause)
    def replay():
        click('Tiếp tục lộ trình');start_station('GN101');answer(1);click('Tiếp tục');answer(2);click('Hoàn thành lượt học');expect(page.get_by_text('+0 XP',exact=True)).to_be_visible();click('Về học phần')
    check('Replay reward is zero',replay)
    check('HK3 assessment same 15-question template',lambda:assessment(3))
    def da():
        nav('Học tập');open_course('DA205');start_station('DA205');answer(0);click('Hoàn thành lượt học');assert_title('Hoàn thành lượt học!');page.screenshot(path=str(qa/'student-result-hk3.png'));click('Tiếp tục lộ trình');start_station('DA205','s2');answer(1);click('Tiếp tục');field('answer','6');click('Kiểm tra');click('Hoàn thành lượt học');assert_title('Hoàn thành lượt học!');click('Tiếp tục lộ trình');start_station('DA205','s3');
        for v in ['FROM','WHERE','GROUP BY','HAVING','SELECT']:click(v)
        click('Kiểm tra');click('Hoàn thành lượt học');assert_title('Hoàn thành lượt học!');click('Về học phần')
    check('DA205 multiple choice, fill and SQL ordering',da)
    def advice():
        nav('Lộ trình ôn tập');expect(page.get_by_text('Cố vấn học tập · Lumi AI')).to_be_visible();click('Cập nhật gợi ý');expect(btn('Học theo gợi ý')).to_be_visible()
    check('Personalized advice card',advice)
    def question():
        nav('Hỏi giảng viên');page.locator('button[data-action=chatOpen][data-code=GN101]').first.click();page.locator('#chat-text').fill('Em muốn hỏi về giới hạn');click('Lưu bản soạn');click('← Hộp thư');page.locator('button[data-action=chatOpen][data-code=GN101]').first.click();expect(page.locator('#chat-text')).to_have_value('Em muốn hỏi về giới hạn');click('Gửi tin nhắn');expect(page.get_by_text('Em muốn hỏi về giới hạn',exact=True)).to_be_visible();logout()
    check('Chat draft restored then send',question)
    check('Login lecturer',lambda:login('linh.np@lumina.edu.vn'))
    def reply():
        page.get_by_role('button',name='Thông báo · 1',exact=True).click();click('Mở');expect(page.get_by_text('Em muốn hỏi về giới hạn',exact=True)).to_be_visible();page.locator('#chat-text').fill('Em xem quy tắc hàm liên tục.');click('Gửi tin nhắn');expect(page.get_by_text('Em xem quy tắc hàm liên tục.',exact=True)).to_be_visible()
    check('Lecturer unread notification routes to conversation and reply',reply)
    def knowledge():
        nav('Kho tri thức AI');page.locator('button[data-action=go][data-page=editor][data-code=GN101][data-id=s1]').click();field('content','Bổ sung ví dụ giới hạn bản 1');page.locator('input[data-file=knowledge]').set_input_files({'name':'baitap.pdf','mimeType':'application/pdf','buffer':b'%PDF-1.4\n%%EOF'});expect(page.get_by_text('baitap.pdf',exact=False)).to_be_visible();click('Lưu nháp');click('Xác thực & xuất bản');expect(page.get_by_text('Bổ sung v1 đang có hiệu lực')).to_be_visible();field('content','Bổ sung ví dụ giới hạn bản 2');click('So sánh phiên bản');expect(page.get_by_text('Bổ sung ví dụ giới hạn bản 1',exact=True)).to_be_visible();expect(page.get_by_text('Bổ sung ví dụ giới hạn bản 2',exact=True)).to_be_visible();assert btn('Xem tệp').count()==0;page.screenshot(path=str(qa/'knowledge-compare.png'))
    check('Knowledge upload, publish and compare draft, no file preview',knowledge)
    def propose():
        nav('Đề xuất chủ đề');click('Tạo đề xuất');field('title','Chủ đề kiểm thử');field('reason','Bổ sung ví dụ ứng dụng');click('Gửi đề xuất');expect(page.get_by_text('Chủ đề kiểm thử',exact=True)).to_be_visible();logout()
    check('Lecturer submits proposal',propose)
    check('Login Admin',lambda:login('duc.hm@lumina.edu.vn'))
    def approval():
        page.get_by_role('button',name='Thông báo · 1',exact=True).click();click('Mở');click('Xác nhận');expect(page.get_by_text('Đã duyệt',exact=True)).to_be_visible();click('Mở khung kiến thức');expect(page.get_by_text('Trạm kiến thức',exact=True)).to_be_visible()
    check('Admin proposal notice, approve and open framework',approval)
    def account():
        nav('Tài khoản & CSV');click('Cấp tài khoản');field('id','LIU260999');field('name','Nguyễn Văn An');field('email','an.nv@lumina.edu.vn');click('Cấp tài khoản');expect(page.get_by_text('Thông tin cấp tài khoản')).to_be_visible();temp=page.locator('td code').inner_text();logout();login('an.nv@lumina.edu.vn',temp);assert_title('Bắt buộc đổi mật khẩu');field('old',temp);field('next','New@Pass123');field('confirm','New@Pass123');click('Đổi mật khẩu');assert_title('Chào mừng bạn!');login('an.nv@lumina.edu.vn','New@Pass123');assert_title('Học tập');logout()
    check('Create account and forced password change',account)
    def suspend():
        login('khang.lm@lumina.edu.vn');page.locator('[name=semester]').select_option('1');open_course('GN101');start_station('GN101','s2');answer(1);click('Tiếp tục');click('Tạm dừng');logout();login('duc.hm@lumina.edu.vn');nav('Khung kiến thức');page.locator('button[data-page=courseAdmin][data-code=GN101]').click();click('Tạm ngưng học liệu');logout();login('khang.lm@lumina.edu.vn');open_course('GN101');start_station('GN101','s2');expect(page.get_by_text('Câu 2/2',exact=False)).to_be_visible();answer(2);click('Hoàn thành lượt học');assert_title('Hoàn thành lượt học!');click('Tiếp tục lộ trình');expect(page.locator('button[data-action=stationStart][data-code=GN101][data-id=s3][data-kind=standard]')).to_be_disabled()
    check('Suspension permits existing attempt only',suspend)
    def mobile():
        nav('Học tập');page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1');page.screenshot(path=str(qa/'mobile-study.png'));page.set_viewport_size({'width':1440,'height':1000})
    check('Mobile 390px no horizontal document overflow',mobile)
    def locked():
        logout();login('duc.hm@lumina.edu.vn');nav('Tài khoản & CSV');page.locator('button[data-action=lockUser][data-id=LIU260211]').click();logout();field('email','khang.lm@lumina.edu.vn');field('password','Lumina@123');click('Đăng nhập');expect(page.get_by_role('status')).to_contain_text('đã bị khóa');assert_title('Chào mừng bạn!')
    check('Locked user cannot log in',locked)
    assert not errors, errors
    browser.close()
server.shutdown()
result={'passed':len(passed),'scenarios':passed,'pageErrors':errors};(qa/'browser-result.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));print(json.dumps(result,ensure_ascii=False,indent=2))
