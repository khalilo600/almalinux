# This script demonstrates a simple data analysis task with Pandas.
# You may need to install it first: pip install pandas

try:
    import pandas as pd

    data = {'Category': ['A', 'B', 'A', 'B', 'A'],
            'Value': [10, 20, 15, 25, 30]}
    df = pd.DataFrame(data)

    pivot_table = df.pivot_table(index='Category', values='Value', aggfunc='sum')
    print(pivot_table)
except ImportError:
    print("Pandas is not installed. Please install it using 'pip install pandas'")
