# ----------------------------------------------------------------
# 20_Building_a_To_Do_List_App.py
# ----------------------------------------------------------------

import tkinter as tk
from tkinter import ttk, messagebox
import os

class TodoApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("To-Do List App")
        self.geometry("400x500")
        self.resizable(False, False)

        self.tasks = []
        self.task_entry_var = tk.StringVar()

        self._create_widgets()
        self._load_tasks()

    def _create_widgets(self):
        # Input Frame
        input_frame = ttk.Frame(self)
        input_frame.pack(pady=10)

        task_entry = ttk.Entry(input_frame, textvariable=self.task_entry_var, width=30, font=("Arial", 12))
        task_entry.pack(side=tk.LEFT, padx=5)
        task_entry.bind("<Return>", lambda event: self.add_task()) # Bind Enter key
        task_entry.focus_set()

        add_button = ttk.Button(input_frame, text="Add Task", command=self.add_task)
        add_button.pack(side=tk.LEFT, padx=5)

        # Task List Frame
        task_list_frame = ttk.Frame(self)
        task_list_frame.pack(pady=10, padx=10, fill=tk.BOTH, expand=True)

        self.task_listbox = tk.Listbox(task_list_frame, height=15, selectmode=tk.SINGLE,
                                       font=("Arial", 12), bd=0, highlightthickness=0)
        self.task_listbox.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)

        task_scrollbar = ttk.Scrollbar(task_list_frame, orient=tk.VERTICAL, command=self.task_listbox.yview)
        task_scrollbar.pack(side=tk.RIGHT, fill=tk.Y)
        self.task_listbox.config(yscrollcommand=task_scrollbar.set)

        # Action Buttons Frame
        action_button_frame = ttk.Frame(self)
        action_button_frame.pack(pady=10)

        mark_complete_button = ttk.Button(action_button_frame, text="Mark Complete", command=self.mark_task_complete)
        mark_complete_button.pack(side=tk.LEFT, padx=5)

        delete_button = ttk.Button(action_button_frame, text="Delete Task", command=self.delete_task)
        delete_button.pack(side=tk.LEFT, padx=5)

        clear_all_button = ttk.Button(action_button_frame, text="Clear All", command=self.clear_all_tasks)
        clear_all_button.pack(side=tk.LEFT, padx=5)

    def add_task(self):
        task_text = self.task_entry_var.get().strip()
        if task_text:
            self.tasks.append({"text": task_text, "completed": False})
            self._update_task_listbox()
            self.task_entry_var.set("")
            self._save_tasks()
        else:
            messagebox.showwarning("Input Error", "Task cannot be empty!")

    def _update_task_listbox(self):
        self.task_listbox.delete(0, tk.END)
        for idx, task in enumerate(self.tasks):
            display_text = task["text"]
            if task["completed"]:
                display_text = "✓ " + display_text
                self.task_listbox.insert(tk.END, display_text)
                self.task_listbox.itemconfig(tk.END, fg="gray", selectforeground="gray")
            else:
                self.task_listbox.insert(tk.END, display_text)
            self.task_listbox.itemconfig(tk.END, {'bg': '#f0f0f0' if idx % 2 == 0 else 'white'})

    def mark_task_complete(self):
        try:
            selected_index = self.task_listbox.curselection()[0]
            self.tasks[selected_index]["completed"] = not self.tasks[selected_index]["completed"]
            self._update_task_listbox()
            self._save_tasks()
        except IndexError:
            messagebox.showwarning("Selection Error", "Please select a task to mark complete.")

    def delete_task(self):
        try:
            selected_index = self.task_listbox.curselection()[0]
            del self.tasks[selected_index]
            self._update_task_listbox()
            self._save_tasks()
        except IndexError:
            messagebox.showwarning("Selection Error", "Please select a task to delete.")

    def clear_all_tasks(self):
        if messagebox.askyesno("Clear All", "Are you sure you want to clear all tasks?"):
            self.tasks = []
            self._update_task_listbox()
            self._save_tasks()

    def _save_tasks(self):
        try:
            with open("tasks.txt", "w") as f:
                for task in self.tasks:
                    f.write(f"{task['text']}::{task['completed']}\n")
        except IOError as e:
            messagebox.showerror("Save Error", f"Could not save tasks: {e}")

    def _load_tasks(self):
        if os.path.exists("tasks.txt"):
            try:
                with open("tasks.txt", "r") as f:
                    for line in f:
                        parts = line.strip().split("::")
                        if len(parts) == 2:
                            self.tasks.append({"text": parts[0], "completed": (parts[1] == "True")})
                self._update_task_listbox()
            except IOError as e:
                messagebox.showerror("Load Error", f"Could not load tasks: {e}")

if __name__ == "__main__":
    app = TodoApp()
    app.mainloop()
