// import React, { useState } from 'react'
// import { nanoid } from 'nanoid';


// const App = () => {

// const[todos , settodos] = useState([
// {id:nanoid() , title: "Kam krle bhaii" , isCompleted: false}
// ])

// const [title, settitle] = useState('')

// const SubmitHandler = (e) =>{
//  e.preventDefault();
  
//  const newtodo = {
//   id: nanoid(),
//   title: title,
//   isCompleted: false

// }
//   let copytodos = [...todos] // copying orginal data
//   copytodos.push(newtodo) // pushing new daTA IN COPY
//   settodos(copytodos) // SETTING DATA
//  // settodos([...todos , newtodo])

//   settitle("")

// }


// const rendertodos = todos.map((todo)=>{ 
//   return <li key ={todo.id}>{todo.title}</li>
// })

// console.log(todos)
   
 
// // const [Completed, setcompleted] = useState(true)
// // const [gender, setgender] = useState('male')
// // const [city, setcity] = useState('mumbai')

// return (
// <div>
// <h1>Create Tasks</h1>
// <form onSubmit={SubmitHandler}>
// <input onChange={(e) => settitle(e.target.value)}
// value={title}
// type="text" 
// placeholder='title' />
// <br />

// {/* <input checked = {Completed}
// onChange={(e) => setcompleted(e.target.checked)}
// type="checkbox" /> Completed
// <br /><br />

// <input value='male'
// onChange={(e) => setgender(e.target.value)}
// checked = {gender == "male" && true}
// type="radio" />
// male

// <input value='Female'
// onChange={(e) => setgender(e.target.checked)}
// checked = {gender == "Female" && true}
// type="radio" />
// Female
// <br />
// <br />
// <select value={city}
// onChange={(e) => setcity(e.target.value)}>
//   <option value='delhi'>Delhi</option>
//   <option value='mumbai'>Mumbai</option>
//   <option value='kolkata'>Kolkata</option>
// </select> */}
// <br /><br />
// <button>Create Todo</button>
// </form>
// <hr />
// <h1>pending todos</h1>
// <ol>{rendertodos}</ol>
// </div>

// )
// }

// export default App



//Component breaking Started(Props Drilling)
//************************************************************************************************* */

import Read from './Components/Read';
import Create from './Components/Create';
import React, { useState } from 'react'



const App = () => {

const[todos , settodos] = useState([
{id:1 , title: "Kam krle bhaii" , isCompleted: false}
])

console.log(todos)
   
// const [Completed, setcompleted] = useState(true)
// const [gender, setgender] = useState('male')
// const [city, setcity] = useState('mumbai')

return (
<div className='text-white flex w-screen h-screen bg-gray-800 p-10'> 
   
   <Create todos={todos} settodos={settodos}/>
   <Read todos={todos} settodos={settodos}/>

</div>

)
}

export default App