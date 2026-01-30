import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    
    const resume = await prisma.resume.create({
      data: {
        title: body.title || '未命名简历',
        templateId: body.templateId,
        content: body.content || '{}'
      }
    })
    
    return resume
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: '创建简历失败'
    })
  }
})
