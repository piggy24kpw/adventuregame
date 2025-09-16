import { dbInstance } from "@/api"
import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest, { params }: { params: Promise<{ user_id: string }> }) {
  const { user_id } = await params
  return dbInstance.get("/user_settings/?user_id=" + user_id).then((result) => {
    return Response.json({ data : result.data })
  }).catch((err)=> {
    console.log(err)
    return Response.json({ message: err })
  })
}

export async function POST(request: Request, { params }: { params: Promise<{ user_id: string }> }) {
  const { user_id } = await params
  const body = await request.json()
  return dbInstance.post("/user_moves", {
    ...body,
    user_id
  }).then((result) => {
    return Response.json({ data : result.data })
  }).catch((err)=> {
    console.log(err)
    return Response.json({ message: err })
  })
}