import { Stack, TextField } from '@mui/material'
import React from 'react'

const TextForm = () => {
  return (
   <Stack  gap={1}>
    <TextField placeholder='ex.. for Wedding' label='Event For' fullWidth/>
   </Stack>
  )
}

export default TextForm