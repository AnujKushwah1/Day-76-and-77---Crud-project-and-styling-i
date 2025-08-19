

const Read = (props) => {
  const todos = props.todos
  const settodos = props.settodos

  const DeleteHandler = (id) => {
    const filterdTodos = todos.filter((todo) => todo.id != id)
    settodos(filterdTodos)
  }

  const rendertodos = todos.map((todo) => {
    return (
      <li key={todo.id}>
        {todo.title} |<span onClick={() => DeleteHandler(todo.id)}>Delete</span>
      </li>
    )
  })

  return (
    <div className='w-[40%] '>
      <hr />
      <h1 className='mb-10 text-5xl font-thin' >pending todos</h1>
      <ol>{rendertodos}</ol>
    </div>
  )
}

export default Read
 