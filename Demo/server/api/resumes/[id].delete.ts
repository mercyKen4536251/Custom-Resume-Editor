import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, 'id')
    
    if (!id) {
      throw createError({
        statusCode: 400,
        message: '缺少简历ID'
      })
    }
    
    await prisma.resume.delete({
      where: { id }
    })
    
    return { success: true }
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: '删除简历失败'
    })
  }
})
