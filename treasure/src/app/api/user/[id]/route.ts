import { dbInstance } from "@/api"
import type { NextRequest } from 'next/server'

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return dbInstance.get("/users/" + id).then((result) => {
    return Response.json({ data : result.data })
  }).catch((err)=> {
    console.log(err)
    return Response.json({ message: err })
  })
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json()
  return dbInstance.post("/users/" + id, {
    ...body
  }).then((result) => {
    return Response.json({ data : result.data })
  }).catch((err)=> {
    console.log(err)
    return Response.json({ message: err })
  })
}