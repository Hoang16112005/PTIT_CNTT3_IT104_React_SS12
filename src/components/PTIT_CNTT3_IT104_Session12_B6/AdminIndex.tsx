// import React from 'react'

import Content from "./Content";
import Header from "./Header";
import Menu from "./Menu";


export default function AdminIndex() {
  return (
    <div>
        <Header></Header>
      
        <div style={{
            display:"flex",
        }}>
            <Menu></Menu>
            <Content></Content>
        </div>
    </div>
  )
}
