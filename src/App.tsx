import { useEffect, useState } from 'react'

// ================= TYPES =================

type Task = {
  id: number
  title: string
  status: 'todo' | 'doing' | 'done'
  createdAt: string
}

// ================= CONFIG =================

const columnConfig = {
  todo: {
    title: 'Mission Queue',
    emoji: '🤖',
    color: 'border-cyan-400',
    bg: 'bg-cyan-500',
  },

  doing: {
    title: 'Processing',
    emoji: '⚡',
    color: 'border-yellow-400',
    bg: 'bg-yellow-500',
  },

  done: {
    title: 'Completed',
    emoji: '🚀',
    color: 'border-green-400',
    bg: 'bg-green-500',
  },
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [inputValue, setInputValue] =
    useState('')

  // ================= STORAGE =================

  useEffect(() => {
    const savedTasks =
      localStorage.getItem(
        'robotic-todo'
      )

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(
      'robotic-todo',
      JSON.stringify(tasks)
    )
  }, [tasks])

  // ================= ADD =================

  const addTask = () => {
    if (inputValue.trim() === '') return

    const newTask: Task = {
      id: Date.now(),
      title: inputValue,
      status: 'todo',
      createdAt:
        new Date().toLocaleDateString(),
    }

    setTasks([...tasks, newTask])

    setInputValue('')
  }

  // ================= UPDATE =================

  const updateTask = (
    id: number,
    newTitle: string
  ) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, title: newTitle }
          : task
      )
    )
  }

  // ================= MOVE =================

  const moveTask = (
    id: number,
    newStatus: 'todo' | 'doing' | 'done'
  ) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    )
  }

  // ================= DELETE =================

  const deleteTask = (id: number) => {
    setTasks(
      tasks.filter(task => task.id !== id)
    )
  }

  // ================= FILTER =================

  const getTasksByStatus = (
    status: 'todo' | 'doing' | 'done'
  ) => {
    return tasks.filter(
      task => task.status === status
    )
  }

  // ================= PERCENTAGE =================

  const completedPercentage =
    tasks.length === 0
      ? 0
      : Math.round(
          (getTasksByStatus('done')
            .length /
            tasks.length) *
            100
        )

  return (
    <div className="min-h-screen bg-[#09111f] text-cyan-300 p-8 overflow-hidden relative">

      {/* GLOW */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500 opacity-20 blur-[120px]"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 opacity-20 blur-[120px]"></div>

      {/* HEADER */}
      <div className="text-center mb-12 relative z-10">

        <h1 className="text-6xl font-black text-cyan-300 tracking-widest">
          PAPAN SUKSES
        </h1>

        <p className="text-xl mt-4 text-cyan-100">
          MAU KELAR?KERJAIN!!!
        </p>

      </div>

      {/* ROBOT FACE */}
      <div className="flex justify-center mb-10">

        <div className="bg-[#111827] border-4 border-cyan-400 rounded-[40px] p-8 shadow-[0_0_40px_#22d3ee]">

          <div className="flex gap-10 justify-center mb-6">

            <div className="w-10 h-10 bg-cyan-400 rounded-full animate-pulse"></div>

            <div className="w-10 h-10 bg-cyan-400 rounded-full animate-pulse"></div>

          </div>

          <div className="w-32 h-4 bg-cyan-400 rounded-full mx-auto"></div>

        </div>
      </div>

      {/* INPUT */}
      <div className="bg-[#111827] border-2 border-cyan-400 rounded-[30px] p-6 shadow-[0_0_30px_#22d3ee] max-w-4xl mx-auto mb-10 relative z-10">

        <h2 className="text-3xl font-black mb-5">
          ⚡ Add New Mission
        </h2>

        <div className="flex flex-col md:flex-row gap-4">

          <input
            type="text"
            value={inputValue}
            onChange={(e) =>
              setInputValue(
                e.target.value
              )
            }
            onKeyDown={(e) =>
              e.key === 'Enter' &&
              addTask()
            }
            placeholder="Enter mission..."
            className="flex-1 px-5 py-4 rounded-2xl bg-[#09111f] border-2 border-cyan-400 text-cyan-300 text-lg font-bold focus:outline-none"
          />

          <button
            onClick={addTask}
            className="px-8 py-4 rounded-2xl bg-cyan-400 text-black text-xl font-black hover:scale-105 transition-all shadow-[0_0_20px_#22d3ee]"
          >
            ➕ ADD
          </button>

        </div>
      </div>

      {/* STATISTIC */}
      <div className="bg-[#111827] border-2 border-cyan-400 rounded-[30px] p-6 shadow-[0_0_30px_#22d3ee] mb-12 relative z-10">

        <div className="flex justify-between mb-4">

          <h2 className="text-3xl font-black">
            📊 SYSTEM STATISTIC
          </h2>

          <p className="text-3xl font-black text-green-400">
            {completedPercentage}%
          </p>

        </div>

        {/* BAR */}
        <div className="w-full h-8 bg-[#09111f] rounded-full overflow-hidden border border-cyan-400">

          <div
            style={{
              width: `${completedPercentage}%`,
            }}
            className="h-full bg-gradient-to-r from-cyan-400 to-green-400 transition-all duration-700"
          ></div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">

          <div className="bg-[#09111f] border border-cyan-400 rounded-2xl p-5 text-center">

            <h2 className="text-5xl mb-2">
              🤖
            </h2>

            <p className="text-5xl font-black">
              {
                getTasksByStatus(
                  'todo'
                ).length
              }
            </p>

            <p className="mt-2 text-cyan-100">
              Queue
            </p>

          </div>

          <div className="bg-[#09111f] border border-yellow-400 rounded-2xl p-5 text-center">

            <h2 className="text-5xl mb-2">
              ⚡
            </h2>

            <p className="text-5xl font-black text-yellow-300">
              {
                getTasksByStatus(
                  'doing'
                ).length
              }
            </p>

            <p className="mt-2 text-yellow-100">
              Processing
            </p>

          </div>

          <div className="bg-[#09111f] border border-green-400 rounded-2xl p-5 text-center">

            <h2 className="text-5xl mb-2">
              🚀
            </h2>

            <p className="text-5xl font-black text-green-300">
              {
                getTasksByStatus(
                  'done'
                ).length
              }
            </p>

            <p className="mt-2 text-green-100">
              Completed
            </p>

          </div>

        </div>
      </div>

      {/* BOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">

        {(
          Object.keys(
            columnConfig
          ) as Array<
            'todo' | 'doing' | 'done'
          >
        ).map(column => (

          <div
            key={column}
            className={`bg-[#111827] border-2 rounded-[30px] p-5 shadow-[0_0_25px_#22d3ee] ${columnConfig[column].color}`}
          >

            {/* HEADER */}
            <div className="text-center mb-6">

              <h2 className="text-4xl font-black">
                {
                  columnConfig[column]
                    .emoji
                }{' '}
                {
                  columnConfig[column]
                    .title
                }
              </h2>

              <div className="inline-block mt-3 px-4 py-2 rounded-full bg-cyan-400 text-black font-black">
                {
                  getTasksByStatus(
                    column
                  ).length
                } DATA
              </div>

            </div>

            {/* TASKS */}
            <div className="space-y-5">

              {getTasksByStatus(
                column
              ).map(task => (

                <div
                  key={task.id}
                  className="bg-[#09111f] border border-cyan-400 rounded-2xl p-5 hover:scale-[1.02] transition-all shadow-[0_0_20px_#22d3ee]"
                >

                  {/* TITLE */}
                  <input
                    value={task.title}
                    onChange={(e) =>
                      updateTask(
                        task.id,
                        e.target.value
                      )
                    }
                    className="w-full bg-transparent border-b border-cyan-400 text-cyan-300 text-xl font-black pb-2 mb-4 focus:outline-none"
                  />

                  {/* DATE */}
                  <p className="mb-4 text-cyan-100">
                    📅 {task.createdAt}
                  </p>

                  {/* BUTTON */}
                  <div className="flex flex-wrap gap-2">

                    {column !==
                      'todo' && (
                      <button
                        onClick={() =>
                          moveTask(
                            task.id,
                            'todo'
                          )
                        }
                        className="px-3 py-2 rounded-xl bg-cyan-400 text-black font-black"
                      >
                        🤖 Queue
                      </button>
                    )}

                    {column !==
                      'doing' && (
                      <button
                        onClick={() =>
                          moveTask(
                            task.id,
                            'doing'
                          )
                        }
                        className="px-3 py-2 rounded-xl bg-yellow-400 text-black font-black"
                      >
                        ⚡ Run
                      </button>
                    )}

                    {column !==
                      'done' && (
                      <button
                        onClick={() =>
                          moveTask(
                            task.id,
                            'done'
                          )
                        }
                        className="px-3 py-2 rounded-xl bg-green-400 text-black font-black"
                      >
                        🚀 Done
                      </button>
                    )}

                    <button
                      onClick={() =>
                        deleteTask(
                          task.id
                        )
                      }
                      className="px-3 py-2 rounded-xl bg-red-400 text-black font-black"
                    >
                      ❌ Delete
                    </button>

                  </div>
                </div>
              ))}

              {/* EMPTY */}
              {getTasksByStatus(column)
                .length === 0 && (

                <div className="border-2 border-dashed border-cyan-400 rounded-2xl p-10 text-center">

                  <h2 className="text-6xl mb-3">
                    🤖
                  </h2>

                  <p className="text-xl font-black">
                    NO DATA
                  </p>

                </div>
              )}

            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="text-center mt-16 relative z-10">

        <p className="text-2xl font-black text-cyan-300">
          ⚡ SYSTEM ONLINE ⚡
        </p>

      </div>
    </div>
  )
}

export default App