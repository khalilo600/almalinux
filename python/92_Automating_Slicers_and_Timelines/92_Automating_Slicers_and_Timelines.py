# This script demonstrates creating an interactive plot with Plotly.
# You may need to install it first: pip install plotly

try:
    import plotly.express as px

    df = px.data.gapminder().query("country=='Canada'")
    fig = px.line(df, x="year", y="lifeExp", title='Life expectancy in Canada')
    fig.show()
except ImportError:
    print("The 'plotly' library is not installed. Please install it using 'pip install plotly'")
