import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [page, setPage] = useState("login")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [userId, setUserId] = useState ("")
  const [products, setProducts] =useState([])
  const [cart, setCart] = useState([]) 

  useEffect(()=>{
    fetch("http://localhost:8000/products")
    .then(res=>res.json())
    .then(data=>setProducts(data))
  }, [])

  const register =()=>{
    fetch("http://localhost:8000/register",{
      method:'POST',
      headers:{
        "Content-type":"application/json"
      },
      body:JSON.stringify({name, email, password})
    })
    .then(res=>res.text())
    .then(data=>alert(data))

  }

  const login =()=>{
    fetch("http://localhost:8000/login",{
      method:'POST',
    headers:{
      "Content-type":"application/json"
    },
    body:JSON.stringify({email, password})
  })
  .then(res=>res.json())
  .then(data=>{
    if(data._id){
      setUserId(data._id)
      setPage("home")
    }else alert("Invalid User")
  })
  }

  const addCart=(p)=>{
    fetch("http://localhost:8000/cart",{
      method:'POST',
      headers:{
        "Content-type":"application/json"
      },
      body:JSON.stringify({
        userId,
        name:p.name,
        price:p.price
      })
    })
    .then(res=>res.text())
    .then(data=>alert(data))
  } 

  const showCart=()=>{
    fetch("http://localhost:8000/cart/" +userId)
    .then(res=>res.json())
    .then(data=>{
      setCart(data)
      setPage("cart")
    })
  }

  

  return (
    <>
    

  <div className="container mt-4">

    <nav className="navbar navbar-dark bg-dark p-3 mb-4">
      <h3 className="text-white">Shop</h3>

      <button className="btn btn-light" onClick={showCart}>
        Cart
      </button>
    </nav>

    {/* LOGIN PAGE */}
    {page === "login" && (
      <div className="card p-4 mx-auto" style={{maxWidth:"400px"}}>
        <h2 className="text-center">Login</h2>

        <input className="form-control mb-3"
          placeholder="Email"
          onChange={e=>setEmail(e.target.value)}
        />

        <input className="form-control mb-3"
          type="password"
          placeholder="Password"
          onChange={e=>setPassword(e.target.value)}
        />

        <button className="btn btn-primary" onClick={login}>
          Login
        </button>

        <button className="btn btn-link"
          onClick={()=>setPage("register")}>
          Create Account
        </button>
      </div>
    )}

    {/* REGISTER PAGE */}
    {page === "register" && (
      <div className="card p-4 mx-auto" style={{maxWidth:"400px"}}>
        <h2 className="text-center">Register</h2>

        <input className="form-control mb-3"
          placeholder="Name"
          onChange={e=>setName(e.target.value)}
        />

        <input className="form-control mb-3"
          placeholder="Email"
          onChange={e=>setEmail(e.target.value)}
        />

        <input className="form-control mb-3"
          type="password"
          placeholder="Password"
          onChange={e=>setPassword(e.target.value)}
        />

        <button className="btn btn-success" onClick={register}>
          Register
        </button>

        <button className="btn btn-link"
          onClick={()=>setPage("login")}>
          Back to Login
        </button>
      </div>
    )}

    {/* HOME PAGE */}
    {page === "home" && (
      <>
        <h2 className="text-center mb-4">Our Products</h2>

        <div className="row">
          {products.map(p=>(
            <div className="col-md-4 mb-3" key={p._id}>
              <div className="card p-3">
                <h4>{p.name}</h4>
                <h5>₹{p.price}</h5>

                <button className="btn btn-primary"
                  onClick={()=>addCart(p)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </>
    )}

    {/* CART PAGE */}
    {page === "cart" && (
      <>
        <h2>My Cart</h2>

        {cart.map(item=>(
          <div className="card p-3 mb-3" key={item._id}>
            <h5>{item.name}</h5>
            <p>Price: ₹{item.price}</p>
          </div>
        ))}

        <button className="btn btn-primary"
          onClick={()=>setPage("home")}>
          Back to Home
        </button>
      </>
    )}

  </div>




      
    </>
  )
}

export default App
