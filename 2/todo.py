import json
import os
import argparse
from datetime import datetime

TODO_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "tasks.json")


def load_tasks():
    if not os.path.exists(TODO_FILE):
        return []
    with open(TODO_FILE, "r", encoding="utf-8") as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return []


def save_tasks(tasks):
    with open(TODO_FILE, "w", encoding="utf-8") as f:
        json.dump(tasks, f, ensure_ascii=False, indent=2)


def add_task(description):
    tasks = load_tasks()
    task = {
        "id": len(tasks) + 1,
        "description": description,
        "completed": False,
        "created_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "completed_at": None,
    }
    tasks.append(task)
    save_tasks(tasks)
    print(f"已添加任务 #{task['id']}: {description}")


def list_tasks(show_all=False):
    tasks = load_tasks()
    if not tasks:
        print("暂无任务。")
        return

    if not show_all:
        tasks = [t for t in tasks if not t["completed"]]
        if not tasks:
            print("没有待完成的任务。")
            return

    print("=" * 60)
    print(f"{'ID':<4} {'状态':<6} {'描述':<30} {'创建时间':<18}")
    print("-" * 60)
    for task in tasks:
        status = "[✓]" if task["completed"] else "[ ]"
        desc = task["description"]
        if len(desc) > 28:
            desc = desc[:28] + ".."
        print(f"{task['id']:<4} {status:<6} {desc:<30} {task['created_at']:<18}")
    print("=" * 60)
    print(f"共 {len(tasks)} 个任务")


def complete_task(task_id):
    tasks = load_tasks()
    for task in tasks:
        if task["id"] == task_id:
            if task["completed"]:
                print(f"任务 #{task_id} 已经是完成状态。")
                return
            task["completed"] = True
            task["completed_at"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            save_tasks(tasks)
            print(f"已标记任务 #{task_id} 为完成: {task['description']}")
            return
    print(f"未找到任务 #{task_id}。")


def delete_task(task_id):
    tasks = load_tasks()
    for i, task in enumerate(tasks):
        if task["id"] == task_id:
            deleted = tasks.pop(i)
            save_tasks(tasks)
            print(f"已删除任务 #{task_id}: {deleted['description']}")
            return
    print(f"未找到任务 #{task_id}。")


def main():
    parser = argparse.ArgumentParser(description="命令行待办事项管理工具")
    subparsers = parser.add_subparsers(dest="command", help="可用命令")

    add_parser = subparsers.add_parser("add", help="添加新任务")
    add_parser.add_argument("description", nargs="+", help="任务描述")

    list_parser = subparsers.add_parser("list", help="列出待完成任务")
    list_parser.add_argument("-a", "--all", action="store_true", help="显示所有任务（包括已完成）")

    complete_parser = subparsers.add_parser("complete", help="标记任务为完成")
    complete_parser.add_argument("id", type=int, help="任务ID")

    delete_parser = subparsers.add_parser("delete", help="删除任务")
    delete_parser.add_argument("id", type=int, help="任务ID")

    args = parser.parse_args()

    if args.command == "add":
        add_task(" ".join(args.description))
    elif args.command == "list":
        list_tasks(show_all=args.all)
    elif args.command == "complete":
        complete_task(args.id)
    elif args.command == "delete":
        delete_task(args.id)
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
