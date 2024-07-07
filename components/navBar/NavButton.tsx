'use client'
import { Button } from '@mui/material'
import React from 'react'
import { useRouter } from "next/navigation";



const NavButton = ({path,text}:{path:string,text:string}) => {
    const router = useRouter()
    
  return (
    <Button color="inherit" onClick={()=>router.push(path) }>{text}</Button>
  )
}

export default NavButton