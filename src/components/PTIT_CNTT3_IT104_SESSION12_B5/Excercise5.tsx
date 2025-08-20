
export default function Excercise5() {
    // Khia báo đối tượng
    const user = {
        firstName: "Nguyễn Văn",
        lastName: " Nam"
    }
    function formatName():string {
        return user.firstName + user.lastName;
}

  return (
    <div>
       {formatName()}
    </div>
  )
}

