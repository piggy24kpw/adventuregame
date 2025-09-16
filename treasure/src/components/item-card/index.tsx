import Card from "../card"
import {X} from "lucide-react"

type ItemCardProp = {
    itemName: string
    onDelete: () => void
}

export default function ItemCard({itemName, onDelete}: ItemCardProp) {
    return(
        <Card>
            <div className="flex justify-between items-center">
                <span>{itemName}</span>
                <X className="cursor-pointer"/>
            </div>
        </Card>
    )

}