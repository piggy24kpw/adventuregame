import { dbInstance } from "@/api"

export async function POST(request: Request) {
    const body = await request.json()
    return dbInstance.get("/users").then((result) => {
        const { data } = result
        if(data){
            const user = data.find((u: { name: string }) => u.name == body.name)
            if (user && (user.name == body.name && user.password == body.password)){
                return Response.json(user)
            }
        }
        return Response.json({ message: "Incorrect username or password" }, { status: 422 })
    }).catch((err)=> {
        console.log(err)
        return Response.json({ message: err }, { status: 500})
    })
}