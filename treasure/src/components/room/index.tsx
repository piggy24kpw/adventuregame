import Card from "../card"

type RoomProp = {
    item : string
    name : string
    currentRoom : string
}

export default function Room({item, name, currentRoom}: RoomProp) {
    return (
        <Card className={`rounded-[0px] ${ name === currentRoom ? "bg-green-500" : "" }`}>
            <div className="flex flex-col text-center justify-center">
                <span>Room : {name}</span>
                <span>Item : {item}</span>
            </div>
        </Card>

    )
}