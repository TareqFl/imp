import { Button, Stack, Typography } from '@mui/material'
import React from 'react'

const CallToAction = () => {
  return (
    <Stack alignItems='center' justifyContent='center'>
        <Button onClick={()=>{
            const encodedMsg = encodeURIComponent("Hello I would like to build a website.");
            window.open(`https://wa.me/96171535403?text=${encodedMsg}`)
        }}>Click here if you want a website like this?</Button>
    </Stack>
  )
}

export default CallToAction