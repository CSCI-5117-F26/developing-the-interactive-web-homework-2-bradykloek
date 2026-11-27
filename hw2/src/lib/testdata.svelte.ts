export interface Task {
	id: number;
	text: string;
	complete: boolean;
} 

export let tasks = $state<Task[]>([
    {
        id: 1,
        text: "This is my first task name",
        complete: false
    },
    {
        id: 2,
        text: "This is my second task name",
        complete: true
    },
    {
        id: 3,
        text: "This is my third task name",
        complete: false
    }
]);

export function addTask(taskText: string) {
    tasks.push({
        id: Date.now(),
        text: taskText,
        complete: false
    });
}

export function toggleTask(taskId: number) {
    const task = tasks.find((task)=>(task.id === taskId))
    if (task) task.complete = !task.complete;
}

export function getTask(taskId: number) {
    return tasks.find((task)=>(task.id === taskId))
}