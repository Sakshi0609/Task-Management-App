import TaskItem from './TaskItem'

export default function TaskList({ tasks, onToggle, onDelete, onEdit, onReorder }) {
  if (!tasks.length) return (
    <div className="flex flex-col items-center justify-center py-16 text-slate-400">
      <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center mb-3 text-xl">○</div>
      <p className="font-mono text-sm">no tasks here</p>
    </div>
  )
  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task, i) => (
        <TaskItem key={task.id} task={task} index={i}
          onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} onReorder={onReorder} />
      ))}
    </ul>
  )
}