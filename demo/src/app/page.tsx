import Link from 'next/link'
const Home=()=>{
  return(
  <div>
    <h1>First Next Js Application</h1>
    <Link href='/about'>About us</Link>
  </div>
  )
}
export default Home