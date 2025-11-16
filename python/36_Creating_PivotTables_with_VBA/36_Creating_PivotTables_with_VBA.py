# This script demonstrates more data analysis with Pandas.

try:
    import pandas as pd

    data = {'Category': ['A', 'B', 'A', 'B', 'A'],
            'Subcategory': ['X', 'X', 'Y', 'Y', 'X'],
            'Value': [10, 20, 15, 25, 30]}
    df = pd.DataFrame(data)

    pivot_table = df.pivot_table(index='Category', columns='Subcategory', values='Value', aggfunc='sum')
    print(pivot_table)
except ImportError:
    print("Pandas is not installed. Please install it using 'pip install pandas'")
