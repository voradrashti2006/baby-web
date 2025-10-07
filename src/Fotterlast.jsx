
import React from "react";
import Box from '@mui/material/Box';
import { Typography } from "@mui/material";
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import XIcon from '@mui/icons-material/X';

const Fotterlast = () => {
    return (
        <>
            <Box className="Fotter-section">
                <Box className="image">
                    <img src="https://babybo.wpbingosite.com/wp-content/uploads/2020/06/bg-3.png" alt="" />
                    <div className="fotter-color"></div>
                </Box>
                <Box className="TextFotter">
                    <Box className="col-4">
                        <Box className="first">
                            <img src="https://babybo.wpbingosite.com/wp-content/uploads/2022/11/logo.png" alt="" />
                            <p>You will find children’s and children’s<br /> clothing, shoes, toys, strollers, car seats,<br />
                                maternity clothes, accessories and more<br /> for children aged 0-10 in us.</p>
                            <input type="text" placeholder="usename@email.com" /><button>Send</button><img className="arrow" src="https://babybo.wpbingosite.com/wp-content/uploads/2020/06/arrow-2.png" alt="" />
                        </Box>
                    </Box>
                    <Box className="col-2">
                        <Box className="first-col2">
                            <Typography variant="h2" component="h2">Information</Typography>
                            <ul>
                                <li><a href="">About Babybo</a></li>
                                <li><a href="">Career</a></li>
                                <li><a href="">Delivery Terms</a></li>
                                <li><a href="">Terms & Conditions</a></li>
                            </ul>
                        </Box>
                    </Box>
                    <Box className="col-2">
                        <Box className="second-col2">
                            <Typography variant="h2" component="h2">Shipping & Returns</Typography>
                            <ul>
                                <li><a href="">Track Order</a></li>
                                <li><a href="">Shipping Info</a></li>
                                <li><a href="">Store Pickup</a></li>
                                <li><a href="">Same Day Delivery</a></li>
                            </ul>
                        </Box>
                    </Box>
                    <Box className="col-4">
                        <Box className="rightfooter">
                            <Typography variant="h2" component="h2">Let's connect</Typography>
                            <Box className="icon">
                                <TwitterIcon className="i"></TwitterIcon>
                                <InstagramIcon className="i"></InstagramIcon>
                                <FacebookIcon className="i"></FacebookIcon>
                                <XIcon className="i"></XIcon>
                                <img src="" alt="" />
                            </Box>
                        </Box>
                    </Box>
                </Box>
                <Box className="lastfotter">
                    <Box className="text-last">
                        <p>© 2022 <strong>Baby bo</strong> Inc. and its subsidiaries.</p>
                    </Box>
                    <Box className="img-last">
                        <img src="https://babybo.wpbingosite.com/wp-content/uploads/2020/06/payments.png" alt="" />
                    </Box>
                </Box>
            </Box>

        </>
    );
}
export default Fotterlast;