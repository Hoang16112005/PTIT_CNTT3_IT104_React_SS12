
export default function Exercise3() {
    const user = {
        name: "Nguyễn Văn A",
        sex: "Nam",
        birth: "06/03/2024",
        email: "nva@gmail.com",
        address: "Thanh Xuân, Hà Nội"
    }
  return (
    <div>
        <h1>Thông tin cá nhân</h1>
        <li>Họ và tên: {user.name}</li>
        <li>Giới tính: {user.sex}</li>
        <li>Ngày sinh: {user.birth}</li>
        <li>Email: {user.email}</li>
        <li>Địa chỉ: {user.address}</li>
    </div>
  )
}
