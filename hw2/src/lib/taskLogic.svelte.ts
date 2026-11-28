// export interface Task {
// 	id: string;
// 	text: string;
// 	complete: boolean;
//     category: string;
//     timestamp: number;
// } 

// export let tasks = $state<Task[]>([
//     {
//         id: '1',
//         text: "This is my first task name",
//         complete: false,
//         category: "none",
//         timestamp: 1
//     },
//     {
//         id: '2',
//         text: "This is my second task name",
//         complete: true,
//         category: "none",
//         timestamp: 2
//     },
//     {
//         id: '3',
//         text: "This is my third task name",
//         complete: false,
//         category: "none",
//         timestamp: 3
//     }
// ]);


// export function addTask(tasks: Task[], taskText: string, category: string = "none") {
//     tasks.push({
//         id: String(Date.now()),
//         text: taskText,
//         complete: false,
//         category: category,
//         timestamp: Date.now()
//     });
// }

// export function toggleTask(tasks: Task[], taskId: string) {
//     const task = tasks.find((task)=>(task.id === taskId))
//     if (task) task.complete = !task.complete;
// }

// export function getTask(tasks: Task[], taskId: string) {
//     return tasks.find((task)=>(task.id === taskId))
// }

// export function getCategories(tasks: Task[]){
//     let categories = new Set();
//     for (const task of tasks) {
//         categories.add(task.category);
//     }
//     return categories;
// }