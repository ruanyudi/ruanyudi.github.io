"""
将 index.html 导出为 PDF 作品集的脚本
使用 Playwright 来渲染网页并导出为 PDF
"""

import asyncio
from pathlib import Path
from playwright.async_api import async_playwright


async def export_html_to_pdf():
    """将 HTML 文件导出为 PDF"""
    
    # 获取当前脚本所在目录
    script_dir = Path(__file__).parent.absolute()
    html_file = script_dir / "index.html"
    output_pdf = script_dir / "portfolio.pdf"
    
    # 检查 HTML 文件是否存在
    if not html_file.exists():
        print(f"错误: 找不到文件 {html_file}")
        return
    
    print(f"正在将 {html_file} 导出为 PDF...")
    
    async with async_playwright() as p:
        # 启动浏览器
        browser = await p.chromium.launch(headless=True)
        
        # 创建新页面
        page = await browser.new_page()
        await page.emulate_media(media="print", color_scheme="light", reduced_motion="reduce")
        
        # 将 HTML 文件路径转换为 file:// URL
        html_path = html_file.as_uri()
        
        print(f"正在加载页面: {html_path}")
        
        # 打印前主动加载屏幕外的图片，并等待图片和字体完成加载。
        await page.goto(html_path, wait_until="domcontentloaded")
        # 打印时展开摘要和奖项，并主动加载屏幕外的图片。
        await page.evaluate("() => { document.querySelectorAll('details').forEach(d => d.open = true); for (const img of document.images) img.loading = 'eager'; }")
        await page.wait_for_function("Array.from(document.images).every(img => img.complete)")
        await page.evaluate("document.fonts.ready")
        
        # 设置 PDF 选项
        pdf_options = {
            "path": str(output_pdf),
            "format": "A4",
            "print_background": True,  # 包含背景颜色和图片
            "margin": {
                "top": "20mm",
                "right": "15mm",
                "bottom": "20mm",
                "left": "15mm"
            },
            "prefer_css_page_size": False,
            "display_header_footer": False,
        }
        
        print("正在生成 PDF...")
        
        # 导出为 PDF
        await page.pdf(**pdf_options)
        
        # 关闭浏览器
        await browser.close()
        
        print(f"✅ PDF 已成功导出到: {output_pdf}")
        print(f"文件大小: {output_pdf.stat().st_size / 1024 / 1024:.2f} MB")


if __name__ == "__main__":
    try:
        asyncio.run(export_html_to_pdf())
    except ImportError:
        print("错误: 未安装 playwright 库")
        print("请运行以下命令安装:")
        print("  pip install playwright")
        print("  playwright install chromium")
    except Exception as e:
        print(f"导出过程中出现错误: {e}")
        import traceback
        traceback.print_exc()


