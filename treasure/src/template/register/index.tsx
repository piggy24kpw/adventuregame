'use client'

import Button from "@/components/button"
import Card from "@/components/card"
import Input from "@/components/input"
import { ChangeEvent, useState } from "react"

export default function RegisterForm(){
    const [username, setUsername] = useState<string>("")
    const[password, setPassword] = useState<string>("")
    const[confirmPassword, setConfirmPassword] = useState<string>("")

    const handleRegister = async () => {
        if(password !== confirmPassword){
            alert("Passwords do not match")
            return
        }
        
        const result = await fetch('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        })

        if(result.ok){
            alert("Registration successful")
            setUsername("")
            setPassword("")
            setConfirmPassword("")
        } else {
            const errorData = await result.json()
            alert(`Registration failed: ${errorData.message}`)
        }   


    }

    return (
        <Card>
                 <div className="flex flex-col gap-3">
                    <div>
                        <Input placeholder="Enter username" 
                            value={username} 
                            onChange={(e: ChangeEvent<HTMLInputElement>) => { setUsername(e.target.value)}}/>
                    </div>
                    <div>
                        <Input placeholder="Enter password"
                            value={password} 
                            onChange={(e) => {setPassword(e.target.value)}}
                            />
                    </div>
                    <div>
                        <Input placeholder="Confirm password"
                            value={confirmPassword} 
                            onChange={(e) => {setConfirmPassword(e.target.value)}}
                            />
                    </div>
                    <div>
                        <Button onClick={handleRegister}>Register</Button>
                    </div>
                </div>
        </Card>
    )
}