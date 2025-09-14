import React from 'react';
import { TiSocialFacebook, TiSocialInstagram, TiSocialLinkedin, TiSocialTwitter } from 'react-icons/ti';

const Footer = () => {
    return (
        <div className='bg-[#007E85]  flex justify-around text-white  p-4 mt-10'>
            <div className='mt-10'>
                <h4>Copyright © Smartcare. All Rights Reserved </h4>
                <p className='mt-2'>Follow us</p>
                <div className='flex gap-4 text-2xl mt-2'>
                    <TiSocialInstagram />
                    <TiSocialFacebook />
                    <TiSocialLinkedin />
                    <TiSocialTwitter />

                </div>
            </div>
            <div className='flex gap-20 mt-10'>
                <div>
                    <h1 className='mb-4'>Company</h1>
                    <p>About</p>
                    <p>About</p>
                    <p>About</p>
                    <p>About</p>
                    <p>About</p>
                </div>
                <div>
                    <h1 className='mb-4'>Support</h1>
                    <p>Geting start</p>
                    <p>Geting start</p>
                    <p>Geting start</p>
                    <p>Geting start</p>
                    <p>Geting start</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;