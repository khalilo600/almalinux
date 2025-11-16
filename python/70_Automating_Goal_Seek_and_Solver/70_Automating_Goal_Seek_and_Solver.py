# This script demonstrates a simple optimization problem with SciPy.
# You may need to install it first: pip install scipy

try:
    from scipy.optimize import minimize

    def objective(x):
        return (x - 2)**2

    result = minimize(objective, 0)
    print(f"The minimum of the function is at x = {result.x[0]}")
except ImportError:
    print("The 'scipy' library is not installed. Please install it using 'pip install scipy'")
