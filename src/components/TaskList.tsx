import { useRef, useState } from 'react'

import '../styles/tasklist.scss'

import { FiTrash, FiCheckSquare } from 'react-icons/fi'

interface Task {
  id: number;
  title: string;
  isComplete: boolean;
}

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const nextId = useRef(1);
  const input = useRef<HTMLInputElement>(null);
  const [filter, setFilter] = useState('Todas');
  const done = tasks.filter(task => task.isComplete).length;
  const visible = tasks.filter(task => filter === 'Todas' || task.isComplete === (filter === 'Concluídas'));

  function handleCreateNewTask() {
    const title = newTaskTitle.trim();
    if (!title) return;
    const item = { id: nextId.current++, title, isComplete: false };
    setTasks(current => [...current, item]);
    setNewTaskTitle('');
    if (filter === 'Concluídas') setFilter('Todas');
    input.current?.focus();
  }

  function handleToggleTaskCompletion(id: number) {
    setTasks(current => current.map(task =>
      task.id === id ? { ...task, isComplete: !task.isComplete } : task
    ));
  }

  function handleRemoveTask(id: number) {
    setTasks(current => current.filter(task => task.id !== id));
  }

  return (
    <section className="task-list container">
      <header>
        <h2>Minhas tarefas</h2>

        <form className="input-group" onSubmit={event => { event.preventDefault(); handleCreateNewTask(); }}>
          <input 
            ref={input} aria-label="Nova tarefa" type="text" maxLength={300} 
            placeholder="Adicionar novo todo" 
            onChange={(e) => setNewTaskTitle(e.target.value)}
            value={newTaskTitle}
          />
          <button type="submit" data-testid="add-task-button" aria-label="Adicionar tarefa" disabled={!newTaskTitle.trim()}>
            <FiCheckSquare size={16} color="#fff"/>
          </button>
        </form>
      </header>
      <div className="progress">
        <p role="status">{done} de {tasks.length} concluídas</p>
        <progress aria-label="Progresso das tarefas" value={done} max={tasks.length || 1} />
      </div>
      <div className="task-filters" role="group" aria-label="Exibir tarefas">
        {['Todas', 'Pendentes', 'Concluídas'].map(label => (
          <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>
        ))}
      </div>

      <main>
        {!visible.length && <p>{tasks.length ? 'Nenhuma tarefa neste filtro.' : 'Digite sua primeira tarefa e pressione Enter.'}</p>}
        <ul>
          {visible.map(task => (
            <li key={task.id}>
              <div className={task.isComplete ? 'completed' : ''} data-testid="task" >
                <label className="checkbox-container">
                  <input 
                    type="checkbox"
                    aria-label={task.title}
                    checked={task.isComplete}
                    onChange={() => handleToggleTaskCompletion(task.id)}
                  />
                  <span className="checkmark"></span>
                </label>
                <p>{task.title}</p>
              </div>

              <button type="button" aria-label={`Remover ${task.title}`} data-testid="remove-task-button" onClick={() => handleRemoveTask(task.id)}>
                <FiTrash size={16}/>
              </button>
            </li>
          ))}
          
        </ul>
      </main>
    </section>
  )
}
