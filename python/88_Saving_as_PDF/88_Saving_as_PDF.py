# This script demonstrates saving a plot as a PDF with Matplotlib.
try:
    import matplotlib.pyplot as plt

    x = [1, 2, 3, 4]
    y = [1, 4, 9, 16]

    plt.plot(x, y)
    plt.savefig("my_plot.pdf")
    print("my_plot.pdf created.")
except ImportError:
    print("Matplotlib is not installed. Please install it using 'pip install matplotlib'")
