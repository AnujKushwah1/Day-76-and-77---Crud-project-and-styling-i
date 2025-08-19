import { nanoid } from 'nanoid'
import { useState } from 'react'
const Create = (props) => { 
  const todos = props.todos
  const settodos = props.settodos

  const [title, settitle] = useState('')

  const SubmitHandler = (e) => {
    e.preventDefault()

    const newtodo = {
      id: nanoid(),
      title: title,
      isCompleted: false,
    }
    let copytodos = [...todos] // copying orginal data
    copytodos.push(newtodo) // pushing new daTA IN COPY
    settodos(copytodos) // SETTING DATA
    // settodos([...todos , newtodo])

    settitle('')
  }

  return (
    <div className=" w-[60%] p-10 ">
      <h1 className="mb-10 text-5xl  font-thin">Set <span className='text-red-400'>Reminders</span>  <br />for tasks</h1>
      <form onSubmit={SubmitHandler}>
        <input
          className="p-2 border-b w-full text-2xl font-thin outline-0"
          onChange={(e) => settitle(e.target.value)}
          value={title}
          type="text"
          placeholder="title"
        />
        <br />
        <br />
        <br />
        <button className="mt-5 text-xl px-10 py border rounded">
          Create Todo
        </button>
      </form>
    </div>
  )
}

export default Create
