# This script demonstrates data validation with the 'pydantic' library.
# You may need to install it first: pip install pydantic

try:
    from pydantic import BaseModel, ValidationError

    class User(BaseModel):
        id: int
        name: str

    try:
        user = User(id=1, name='John Doe')
        print("User is valid.")
    except ValidationError as e:
        print(e)

    try:
        invalid_user = User(id='abc', name='John Doe')
    except ValidationError as e:
        print("\nInvalid user data:")
        print(e)
except ImportError:
    print("The 'pydantic' library is not installed. Please install it using 'pip install pydantic'")
