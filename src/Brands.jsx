import React from "react";
import Slider from "react-slick";
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";

const Brands = () => {

    const settings = {
        dots: false,
        infinite: true,
        arrows: false,
        infinite: true,
        autoplay: true,
        default: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        initialSlide: 0,
        speed: 1500,
        autoplaySpeed: 1500,
    };
    return (
        <>

<Box className="image-first">
    <Box className="first-text">
        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/banner-28.jpg" alt="" />
        <span>baby accessories</span>
        <h3>The socks, the lion...</h3>
    </Box>
    <Box className="second-text">
        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/banner-29.jpg" alt="" />
        <span>Handicrafts</span>
        <h3>Wooden toys</h3>
    </Box>
    <Box className="third-text">
        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/banner-30.jpg" alt="" />
        <span>Kid fashion</span>
        <h3>Pink socks, shoes and toys</h3>
    </Box>
</Box>




            <div className="slider-container-section">
                <Typography variant="h2" component="h2">Brands</Typography>
                <Slider {...settings}>
                    <div className="silder">
                        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/10/brand-1.png" alt="" />
                    </div>
                    <div className="silder">
                        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/10/brand-2.png" alt="" />
                    </div>
                    <div className="silder">
                        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/10/brand-3.png" alt="" />
                    </div>
                    <div className="silder">
                        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/10/brand-4.png" alt="" />
                    </div>
                    <div className="silder">
                        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/10/brand-5.png" alt="" />
                    </div>
                </Slider>
            </div>


        </>






    );
}
export default Brands;