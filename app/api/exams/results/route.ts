import { NextRequest, NextResponse } from 'next/server'
import { verifyAuth } from '@/lib/auth'

interface ExamResult {
  examId: string
  answers: Record<string, string>
  score: number
  correctAnswers: number
  totalQuestions: number
  timeTaken: number
  skillScores: Record<string, number>
}

// Store exam results in-memory (will migrate to database)
const examResults = new Map<string, ExamResult[]>()

export async function POST(req: NextRequest) {
  try {
    const auth = await verifyAuth(req)
    if (!auth.valid) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { examId, answers, score, correctAnswers, totalQuestions, timeTaken, skillScores } = body

    // Validate input
    if (!examId || !answers || score === undefined || !skillScores) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Store result
    const userId = auth.userId
    if (!userId) {
      return NextResponse.json({ error: 'User ID not found in token' }, { status: 401 })
    }

    if (!examResults.has(userId)) {
      examResults.set(userId, [])
    }

    const result: ExamResult = {
      examId,
      answers,
      score,
      correctAnswers,
      totalQuestions,
      timeTaken,
      skillScores,
    }

    examResults.get(userId)!.push(result)

    return NextResponse.json({
      success: true,
      message: 'Exam result saved successfully',
      result: {
        id: `result-${Date.now()}`,
        ...result,
        savedAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error('Error saving exam result:', error)
    return NextResponse.json(
      { error: 'Failed to save exam result' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  try {
    const auth = await verifyAuth(req)
    if (!auth.valid) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const userId = auth.userId
    if (!userId) {
      return NextResponse.json({ error: 'User ID not found in token' }, { status: 401 })
    }

    const userResults = examResults.get(userId) || []

    return NextResponse.json({
      success: true,
      results: userResults,
      count: userResults.length,
    })
  } catch (error) {
    console.error('Error fetching exam results:', error)
    return NextResponse.json(
      { error: 'Failed to fetch exam results' },
      { status: 500 }
    )
  }
}
