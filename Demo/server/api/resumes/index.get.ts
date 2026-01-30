import { prisma } from '~/server/utils/prisma'

export default defineEventHandler(async () => {
  try {
    const resumes = await prisma.resume.findMany({
      orderBy: {
        updatedAt: 'desc'
      }
    })
    return resumes
  } catch (error) {
    throw createError({
      statusCode: 500,
      message: '获取简历列表失败'
    })
  }
})
