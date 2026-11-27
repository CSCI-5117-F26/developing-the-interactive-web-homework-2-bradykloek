export interface Task {
	id: number;
	text: string;
	complete: boolean;
    category: string;
} 

export let tasks = $state<Task[]>([
    {
        id: 1,
        text: "This is my first task name",
        complete: false,
        category: "none"
    },
    {
        id: 2,
        text: "This is my second task name",
        complete: true,
        category: "none"
    },
    {
        id: 3,
        text: "This is my third task name",
        complete: false,
        category: "none"
    }
]);

export function addTask(taskText: string, category: string = "none") {
    tasks.push({
        id: Date.now(),
        text: taskText,
        complete: false,
        category: category
    });
}

export function toggleTask(taskId: number) {
    const task = tasks.find((task)=>(task.id === taskId))
    if (task) task.complete = !task.complete;
}

export function getTask(taskId: number) {
    return tasks.find((task)=>(task.id === taskId))
}

export function getCategories(tasks){
    let categories = new Set();
    for (const task of tasks) {
        categories.add(task.category);
    }
    return categories;
}