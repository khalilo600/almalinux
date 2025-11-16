# This script demonstrates creating a bar chart with Matplotlib.

try:
    import matplotlib.pyplot as plt

    labels = ["A", "B", "C"]
    values = [10, 20, 15]

    plt.bar(labels, values)
    plt.xlabel("Category")
    plt.ylabel("Value")
    plt.title("Bar Chart")
    plt.show()
except ImportError:
    print("Matplotlib is not installed. Please install it using 'pip install matplotlib'")
