# This script demonstrates data transformation with Pandas.
try:
    import pandas as pd

    data = {'Value': [10, 20, 30, 40, 50]}
    df = pd.DataFrame(data)

    # Create a new column
    df['New Value'] = df['Value'] * 2
    print(df)
except ImportError:
    print("Pandas is not installed. Please install it using 'pip install pandas'")
