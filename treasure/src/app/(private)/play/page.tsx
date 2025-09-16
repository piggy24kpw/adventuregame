import Card from "@/components/card";
import NavBar from "@/components/nav-bar";
import ItemCard from "@/components/item-card";
import Room from "@/components/room";
import Input from "@/components/input";
import Button from "@/components/button";

export default function Play() {
    return <>
        <NavBar name="Player"/>
        <ItemCard itemName="sdfg" onDelete={()=>{}}/>
        <Room currentRoom="A" name="A" item="Map" />
        <Room currentRoom="A" name="B" item="Map" />
        <Input value="test" placeholder="Enter something"/>
        <Button>Click me</Button>
    </>
}