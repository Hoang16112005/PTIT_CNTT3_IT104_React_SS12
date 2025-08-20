// import React from 'react'

import Article from "./Article";
import Header from "./Header";
import Main from "./Main";
import Menu from "./Menu";
import Navbar from "./Navbar";

export default function UserLayout() {
  return (
    <div>
      <Header></Header>
      <Navbar></Navbar>
      <div style={{
        flex:"1",
        display:"flex",
        height:"60vh"
      }}>
        <Menu></Menu>
        <Main></Main>
        <Article></Article>
      </div>
    </div>
  )
}
