function App() {
    
  return (
    <>
      <form action="">
        <div className="todo-container">
          <h1 className="heading">Todo Manager</h1>

          <input type="text" name="input" id="input-value" />

          <button id="save-button">Add Task</button>

          <input type="text" name="desc" id="desc-value" />
        </div>
      </form>

      <ul id="list">
        <li>
          <div>
            <span className="title">title</span>
            <p>description</p>
          </div>

          <div className="buttons">
            <button className="edit-button">edit</button>
            <button className="delete-button">delete</button>
          </div>
        </li>
      </ul>
    </>
  );
}

export default App;