import os
from datetime import datetime

def generate_tree(start_path, prefix=""):
    items = sorted(os.listdir(start_path))
    tree_str = ""

    for index, item in enumerate(items):
        path = os.path.join(start_path, item)
        connector = "└── " if index == len(items) - 1 else "├── "

        # Add item to the tree string
        tree_str += f"{prefix}{connector}{item}\n"

        # If directory, recurse inside
        if os.path.isdir(path):
            extension = "    " if index == len(items) - 1 else "│   "
            tree_str += generate_tree(path, prefix + extension)

    return tree_str


def main():
    base_path = os.getcwd()  # current folder
    folder_name = os.path.basename(base_path)

    # Output file name with timestamp
    now = datetime.now().strftime("%Y-%m-%d %H-%M-%S")
    output_filename = f"file-structure ({now}).txt"

    # Build tree
    header = f"/{folder_name}\n"
    header += "│\n"
    structure = header + generate_tree(base_path)

    # Write to file
    with open(output_filename, "w", encoding="utf-8") as f:
        f.write(structure)

    print(f"File structure saved to: {output_filename}")


if __name__ == "__main__":
    main()
