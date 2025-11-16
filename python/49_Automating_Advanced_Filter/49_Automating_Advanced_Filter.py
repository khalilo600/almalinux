# This script demonstrates filtering data with Pandas.
try:
    import pandas as pd

    data = {'Category': ['A', 'B', 'A', 'B', 'A'],
            'Value': [10, 20, 15, 25, 30]}
    df = pd.DataFrame(data)

    # Filter for Category 'A'
    filtered_df = df[df['Category'] == 'A']
    print(filtered_df)
except ImportError:
    print("Pandas is not installed. Please install it using 'pip install pandas'")
