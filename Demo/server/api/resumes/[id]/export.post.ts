import puppeteer from 'puppeteer'

export default defineEventHandler(async (event) => {
  let browser = null
  
  try {
    const body = await readBody(event)
    const { html, styleConfig } = body

    if (!html) {
      throw createError({
        statusCode: 400,
        message: '缺少HTML内容'
      })
    }

    // 启动浏览器
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    })

    const page = await browser.newPage()

    // 构建完整的HTML页面
    const fullHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              font-size: ${styleConfig.fontSize || 14}px;
              line-height: ${styleConfig.lineHeight || 1.6};
              color: #333;
            }
            .resume-container {
              padding: ${styleConfig.padding || 40}px;
            }
          </style>
        </head>
        <body>
          <div class="resume-container">
            ${html}
          </div>
        </body>
      </html>
    `

    await page.setContent(fullHtml, {
      waitUntil: 'networkidle0'
    })

    // 生成PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }
    })

    await browser.close()

    // 设置响应头
    setResponseHeaders(event, {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="resume.pdf"'
    })

    return pdfBuffer
  } catch (error) {
    if (browser) {
      await browser.close()
    }
    console.error('导出PDF失败:', error)
    throw createError({
      statusCode: 500,
      message: '导出PDF失败'
    })
  }
})
