
import { dbInstance } from "@/api"

export async function POST(request: Request) {
    const body = await request.json()
    return dbInstance.post("/users", { ...body }).then((result) => {
        return Response.json(result.data)
    }).catch((err)=> {
        console.log(err)
        return Response.json({ message: err }, { status: 500})
    })
}