// import React from 'react'

import RowTable from "./RowTable";


export default function TableUser() {
    return (
        <div>
            <table 
                border={1}
                cellPadding={10}
                style={{ width: "100%", borderCollapse: "collapse", textAlign:"center"}}>               
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Họ và tên</th>
                        <th>Ngày sinh</th>
                        <th>Giới tính</th>
                        <th>Địa chỉ</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    <RowTable></RowTable>
                </tbody>
            </table>
        </div>
    )
}
