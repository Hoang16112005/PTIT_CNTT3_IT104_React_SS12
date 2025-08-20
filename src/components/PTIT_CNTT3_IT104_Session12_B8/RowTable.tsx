// import React from 'react'

export default function RowTable() {
    const users = [
        {
            id: 1,
            name: "Malcolm Lockyer",
            birth:"21/03/1961",
            gender:"Nam",
            address:"New York",
        },
        {
            id: 2,
            name:"Maria",
            birth:"11/02/1990",
            gender:"Nữ",
            address:"London",
        }
    ]
  return (
    <>
        {users.map((item, index)=>(
            <tr key={item.id}>
                <td>{index+1}</td>
                <td>{item.name}</td>
                <td>{item.birth}</td>
                <td>{item.gender}</td>
                <td>{item.address}</td>
                <td style={{display:"flex", gap:"10px", justifyContent:"center"}}>
                    <button style={{border:"none", borderRadius:"5px"}}>Sửa</button>
                    <button style={{backgroundColor:"red", color:"white", border:"none", borderRadius:"5px"}}>Xóa</button>
                </td>
            </tr>
        ))}
    </>
  )
}
