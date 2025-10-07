
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';




const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: (theme.vars ?? theme).palette.text.secondary,
    ...theme.applyStyles('dark', {
        backgroundColor: '#1A2027',
    }),
}));


const Shop = () => {
    return (
        <>

            <Box className="shopcard">
                <Box className="test1">
                    <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/10/banner-17.jpg" alt="" />
                    <Box className="first">
                        <Typography variant="h3" component="h3">
                            50% Sale
                        </Typography>
                        <Typography className='Just'>Just for today</Typography>
                        <Box className="showimg">
                            <img className='imgfirst' src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/squid-2.png" alt="" />
                            <img className='imgcircle' src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/sun-5.png" alt="" />
                        </Box>
                    </Box>
                </Box>
                <Box className="test2">
                    <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/10/banner-18.jpg" width="100%" alt="" />
                    <Box className="second">
                        <Typography variant="h3" component="h3">
                            What do we have?
                        </Typography>
                        <button className="See More">See More</button>
                        <Box className="yellowimg">
                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/octopus-2.png" alt="" />
                        </Box>
                    </Box>
                </Box>
            </Box>


            <Box className="bigimg">
                <img src="https://babybo.wpbingosite.com/wp-content/plugins/wpbingo/lib/lookbook/images/bwp_lookbook/lookbook-2.jpg" alt="" />
                <Box className="bigtext">
                    <Typography variant="h3" component="h3">
                        Nice bedroom!
                    </Typography>
                    <Typography variant="h2" component="h2">
                        Children's room< br />furniture
                    </Typography>
                    <button className="ShopNow">Shop Now</button>
                </Box>
            </Box>

            <Box className="collection">
                <Typography variant="h2" component="h2">Our collection</Typography>
                <p>Explore our collection</p>
            </Box>
            <Box className="image-first">
                <Box className="first-text">
                    <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/banner-25.jpg" alt="" />
                    <span>Fashion children's costumes</span>
                    <h3>Pink coat and skirt</h3>
                </Box>
                <Box className="second-text">
                    <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/banner-26.jpg" alt="" />
                    <span>Handicrafts</span>
                    <h3>Wooden toys</h3>
                </Box>
                <Box className="third-text">
                    <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/banner-27.jpg" alt="" />
                    <span>Autumn clothes</span>
                    <h3>Toy bunny, baby shoes</h3>
                </Box>
            </Box>


        </>
    );
}
export default Shop;