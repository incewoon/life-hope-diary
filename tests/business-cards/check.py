import asyncio
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright, expect

BASE = 'http://localhost:8080'
ROOT = Path(__file__).parent

async def main():
    errors=[]
    async with async_playwright() as p:
        browser=await p.chromium.launch(headless=True)
        context=await browser.new_context(viewport={'width':1280,'height':1800})
        page=await context.new_page()
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('response',lambda r: errors.append(f'{r.status} {r.url}') if r.status>=400 and r.url.startswith(BASE) else None)
        try:
            await page.goto(BASE+'/contacts',wait_until='domcontentloaded')
            await expect(page.get_by_role('button',name='새 명함',exact=True)).to_be_visible()
            await page.get_by_role('button',name='새 명함',exact=True).click()
            await expect(page.get_by_label('성명',exact=True)).to_be_visible()
            await page.get_by_label('성명',exact=True).fill('명함 테스트')
            await page.get_by_label('소속',exact=True).fill('LH')
            await expect(page.get_by_role('status').filter(has_text='저장됨')).to_be_visible()
            await expect(page.get_by_role('button',name='명함 테스트 LH',exact=True)).to_be_visible()
            # Produce local fixtures only; no external service receives this photo.
            await page.evaluate('''() => { const c=document.createElement('canvas');c.width=800;c.height=470;const x=c.getContext('2d');x.fillStyle='white';x.fillRect(0,0,800,470);x.fillStyle='blue';x.font='40px sans-serif';x.fillText('LH business card test',40,100);window.testPhoto=c.toDataURL('image/png'); }''')
            photo=await page.evaluate('window.testPhoto')
            import base64
            data=base64.b64decode(photo.split(',')[1])
            await page.get_by_label('명함 사진 파일',exact=True).set_input_files({'name':'card.png','mimeType':'image/png','buffer':data})
            image=page.get_by_role('img',name='보관한 명함 사진',exact=True)
            await expect(image).to_be_visible()
            await expect(page.get_by_role('status').filter(has_text='저장됨')).to_be_visible()
            await page.reload(wait_until='domcontentloaded')
            await expect(page.get_by_label('성명',exact=True)).to_have_value('명함 테스트')
            await expect(image).to_be_visible()
            print('check ok: photo and contact fields persist after reload')
            await page.get_by_label('명함 사진 파일',exact=True).set_input_files({'name':'replacement.png','mimeType':'image/png','buffer':data})
            await expect(page.get_by_role('status').filter(has_text='저장됨')).to_be_visible()
            print('check ok: photo replacement saved')
            # Backup serializes all textFields; exercise the actual public backup parser.
            await page.evaluate('''async () => { const {getPage}=await import('/src/lib/db.ts');const {parseBackup}=await import('/src/lib/backup/backup.ts');const id=new URL(location.href).searchParams.get('id');const page=await getPage(id);const restored=parseBackup(JSON.stringify({app:'lh-work-plan',version:1,exportedAt:new Date().toISOString(),year:'all',pages:[page]}));if(restored.pages[0].textFields.businessCardPhoto!==page.textFields.businessCardPhoto)throw Error('Photo missing from backup'); }''')
            print('check ok: photo retained in backup round trip')
            await page.screenshot(path=str(ROOT/'desktop.png'))
            await page.set_viewport_size({'width':390,'height':844})
            await expect(page.get_by_role('button',name='촬영',exact=True)).to_be_visible()
            await page.get_by_role('button',name='사진 교체',exact=True).scroll_into_view_if_needed()
            await page.screenshot(path=str(ROOT/'mobile.png'))
            page.once('dialog',lambda d: d.accept())
            await page.get_by_role('button',name='사진 삭제',exact=True).click()
            await expect(image).to_have_count(0)
            await expect(page.get_by_role('status').filter(has_text='저장됨')).to_be_visible()
            await page.reload(wait_until='domcontentloaded')
            await expect(page.get_by_role('button',name='사진 추가',exact=True)).to_be_visible()
            await expect(image).to_have_count(0)
            await expect(page.get_by_label('성명',exact=True)).to_have_value('명함 테스트')
            print('check ok: deleting photo preserves contact information')
            await expect(page.get_by_role('navigation',name='빠른 이동').get_by_role('link',name='명함',exact=True)).to_be_visible()
            await page.goto(BASE+'/contents',wait_until='domcontentloaded')
            await expect(page.get_by_role('link',name='명함 명함 사진·연락 정보·메모 필기',exact=True)).to_be_visible()
            print('check ok: navigation and contents display 명함')
            if errors: raise AssertionError(errors)
        except Exception:
            print('FAILED at',page.url)
            print(await page.locator('body').aria_snapshot())
            await page.screenshot(path=str(ROOT/'failure.png'))
            raise
        finally:
            await browser.close()

asyncio.run(main())
