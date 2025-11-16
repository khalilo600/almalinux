# This script demonstrates creating a simple plot with Matplotlib.
# You may need to install it first: pip install matplotlib

try:
    import matplotlib.pyplot as plt

    x = [1, 2, 3, 4]
    y = [1, 4, 9, 16]

    plt.plot(x, y)
    plt.xlabel("x")
    plt.ylabel("y")
    plt.title("Simple Plot")
    plt.show()
except ImportError:
    print("Matplotlib is not installed. Please install it using 'pip install matplotlib'")
