import TaskManager from './components/TaskManager';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800 dark:text-white">
          Task Manager
        </h1>
        <TaskManager />
      </div>
    </main>
  );
}
