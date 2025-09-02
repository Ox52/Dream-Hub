
"use client"
import React from 'react'
import Nav from './Nav';
import MobileNavbar from './MobileNavbar';
import { useState } from 'react';

const ResponsiveNav = () => {

  const [showNav,setShowNav] =useState(false);

  const openNavaHandler =()=>setShowNav(true);
  const closeNavHandler =()=>setShowNav(false)

  return (
    <div>
      <Nav openNav={openNavaHandler}/>
      <MobileNavbar showNav ={ showNav} closeNav ={closeNavHandler}/>
    </div>
  );
}

export default ResponsiveNav