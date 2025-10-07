
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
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

const Demo = () => {

    var settings = {
        dots: false,
        // infinite: true,
        arrows: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        initialSlide: 0,
        // autoplay: true,
        default: true,
        speed: 2000,
        autoplaySpeed: 2000,
        cssEase: "linear",
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: false,
                    dots: false
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    initialSlide: 2
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };


    return (
        <>

            <div className="slider-container">
                <Slider {...settings}>
                    <div className="slider1">
                        <Box sx={{ flexGrow: 1 }}>
                            <Grid container spacing={2}>
                                <Grid size={4} className="col-4-1">
                                    <Item className="box1" style={{ width: '100%', height: '570px', backgroundColor: '#E6F9FD', border: 'none', boxShadow: 'none' }}>
                                        <Typography className="taddy">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-1-3.png" alt="" />
                                        </Typography>
                                        <Typography className="shoks">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-2-4.png" alt="" />
                                        </Typography>
                                        <Typography variant="h3" className="Stylish">
                                            Stylish
                                        </Typography>
                                        <Typography variant="h2" className="summerset">
                                            summer set
                                        </Typography>
                                        <button className="ShopNow">Shop Now</button>
                                        <Typography className="start">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-3-4.png" alt="" />
                                        </Typography>
                                        <Typography className="blue">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-4-5.png" alt="" />
                                        </Typography>
                                    </Item>
                                </Grid>
                                <Grid size={8} className="col-8-1">
                                    <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-7-1.jpg" alt="" />
                                </Grid>
                            </Grid>
                        </Box>
                    </div>
                    <div className="slider2">
                        <Box sx={{ flexGrow: 1 }}>
                            <Grid container spacing={2}>
                                <Grid size={4} className="col-4-1">
                                    <Item className="box2" style={{ width: '100%', height: '570px', backgroundColor: '#E6ECFD', border: 'none', boxShadow: 'none' }}>
                                        <Typography className="taddy">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-1-3.png" alt="" />
                                        </Typography>
                                        <Typography className="shoks">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-2-4.png" alt="" />
                                        </Typography>
                                        <Typography variant="h3" className="Stylish">
                                            Children's 
                                        </Typography>
                                        <Typography variant="h2" className="summerset">
                                             fashion trends 
                                        </Typography>


                                        <button className="ShopNow">Shop Now</button>
                                        <Typography className="start">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-3-4.png" alt="" />
                                        </Typography>
                                        <Typography className="blue">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-4-5.png" alt="" />
                                        </Typography>
                                    </Item>
                                </Grid>
                                <Grid size={8} className="col-8-1">
                                    <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-5.jpg" alt="" />
                                </Grid>
                            </Grid>
                        </Box>
                    </div>
                    <div className="slider3">
                        <Box sx={{ flexGrow: 1 }}>
                            <Grid container spacing={2}>
                                <Grid size={4} className="col-4-1">
                                    <Item className="box3" style={{ width: '100%', height: '570px', backgroundColor: '#FDECE6', border: 'none', boxShadow: 'none' }}>
                                        <Typography className="taddy">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-1-3.png" alt="" />
                                        </Typography>
                                        <Typography className="shoks">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-2-4.png" alt="" />
                                        </Typography>
                                        <Typography variant="h3" className="Stylish">
                                            Accessories 
                                        </Typography>
                                        <Typography variant="h2" className="summerset">
                                            kids swim 
                                        </Typography>


                                        <button className="ShopNow">Shop Now</button>
                                        <Typography className="start">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-3-4.png" alt="" />
                                        </Typography>
                                        <Typography className="blue">
                                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-4-5.png" alt="" />
                                        </Typography>
                                    </Item>
                                </Grid>
                                <Grid size={8} className="col-8-1">
                                    <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/img-6-1.jpg" alt="" />
                                </Grid>
                            </Grid>
                        </Box>
                    </div>
                </Slider>
            </div>


        </>
    );
}
export default Demo;