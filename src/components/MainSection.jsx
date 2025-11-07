import { Box, Button, Grid, Typography } from '@mui/material'
import React from 'react'

function MainSection() {
  return (
    <div>
      <Grid container direction="row" alignItems="center" mt={4}>
        <Grid size={{xs:12, sm:6}} order={{xs:2, sm:1}}>
            <Typography variant='h3'>A Bliss in Every Byte.</Typography>
            <Typography variant='h5'>We Offer tasty cakes and sweets for you.</Typography>
            <Button variant='contained' size='large' sx={{borderRadius:5}}>Call Us</Button>
        </Grid>
        <Grid size={{xs:12, sm:6}} justifyContent="center" order={{xs:1, sm:2}}>
            <Box component="img" src='https://api.floraindia.com/upload/x8i2a54tpp1754035623750.webp'/>
        </Grid>
      </Grid>
    </div>
  )
}

export default MainSection
