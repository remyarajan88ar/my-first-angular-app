import { Injectable } from "@angular/core"
import { NewTask } from "./task/task.model"

@Injectable({providedIn: 'root'})
export class TaskService {
    private tasks = [
        {
            id: "t1",
            userId: "u1",
            title: "Master Angular",
            summary: "Learn all basic and advanced features of Angular",
            dueDate: "2025-12-31"
        },
        {
            id: "t2",
            userId: "u3",
            title: "Build First Prototype",
            summary: "Build a first prototype of online shope website",
            dueDate: "2026-5-30"
        },
        {
            id: "t3",
            userId: "u3",
            title: "Prepare Issue Template",
            summary: "Prepare and describe an issue template which will help with project management",
            dueDate: "2026-3-20"
        }
    ]

    constructor(){
        const task = localStorage.getItem("tasks")

        if (task){
        this.tasks = JSON.parse(task)
        }else{
            this.tasks =[]
        }
    }

    getUserTasks(userId: string) {
        return this.tasks.filter((task) => task.userId === userId)
    }

    addNewTask(task: NewTask, userId: string) {
        let size = this.tasks.length
        let newTaskId = "t" + size + 1
        this.tasks.push({
            id: newTaskId,
            userId: userId,
            title: task.title,
            summary: task.summary,
            dueDate: task.date

        })
        this.saveTasks()
    }

    removeTask(id: string){
        this.tasks = this.tasks.filter((task) => task.id !== id)
        this.saveTasks()
    }

    private saveTasks(){
        localStorage.setItem("tasks", JSON.stringify(this.tasks))
    }

}