import "../style/Todo.css";

function ToDo(){
    return (<><header className="hero">
        my Todo List
        
        </header>
        
        <div className="maincontainer">
            <div className="row">
                <div className="item">
                    <label>Add Task</label>
                </div>
                <div>
                    <input type="text" placeholder="Enter a New task"/>
                </div>
            </div>
            <br/>

             <div className="row">
                <div className="item">
                    <label>Add Descripiton</label>
                </div>
                <div>
                    <input type="text area" placeholder="Enter a New task"/>
                </div>
            </div>

            <div className="row">
                <div className="item">
                    <label>Task Kind</label>
                </div>
                <div className="item">
                    <select>
                        <option>Personal</option>
                        <option>College</option>
                        <option>Shopping</option>
                        <option>Workout</option>
                    </select>
                </div>
            </div>

            <div className="row">
                <div className="item">
                    <label>Due Time</label>
                </div>
                <div>
                    <input type="time"/>
                </div>
            </div>

            <div className="row">
                <div className="item">
                    
                </div>
                <div className="item">
                    <button>Add Task</button>
                </div>
            </div>


        </div>
        </>)
}

export default ToDo;