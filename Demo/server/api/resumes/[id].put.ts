import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, 'id')
    const body = await readBody(event)

    if (!id) {
      throw createError({
        statusCode: 400,
        message: '缺少简历ID'
      })
    }

    const resume = await prisma.resume.update({
      where: { id },
      data: {
        title: body.title,
        content: body.content,
        updatedAt: new Date()
      }
    })

    return resume
  } catch (error) {
    console.error('更新简历失败:', error)
    throw createError({
      statusCode: 500,
      message: '更新简历失败'
    })
  }
})
