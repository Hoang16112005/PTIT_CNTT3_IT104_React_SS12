

export default function Exercise2() {
    const n = 10;
    function sum(): string {
        return `${n} + ${n} = ${n + n}` 
    }
    function sub():string{
        return `${n} - ${n} = ${n - n}` 
    }
    function multi():string{
        return `${n} * ${n} = ${n * n}` 
    }
    function div():string{
        return `${n} / ${n} = ${n / n}` 
    }
  return (
    <div>
        <h1>Danh sách kết quả</h1>
      <li>{sum()}</li>
      <li>{sub()}</li>
      <li>{multi()}</li>
     <li> {div()}</li>
    </div>
  )
}
