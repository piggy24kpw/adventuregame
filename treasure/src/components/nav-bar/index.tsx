type NavBarProp = {
    name : string
}

export default function NavBar({name} : NavBarProp) {
    return <>
        <div className="flex justify-end items-center gap-3 p-2 bg-blue-800 h-[50px]">
            <span>Welcome <span className="text-blue-300">{name}</span> !</span>
            <div className="cursor-pointer">Logout</div>
        </div>
    </>

}