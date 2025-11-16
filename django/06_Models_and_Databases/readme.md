# 06 Models and Databases

Django's Object-Relational Mapper (ORM) is a powerful tool that allows you to interact with your database using Python code, rather than writing raw SQL. This lesson covers how to define models, perform database migrations, and interact with your data using the ORM.

## 1. Database Setup

Django supports various database backends (PostgreSQL, MySQL, SQLite, Oracle). The database settings are configured in `myproject/settings.py`. By default, Django uses SQLite, which is a file-based database and requires no additional setup.

```python
# myproject/settings.py

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}
```

## 2. Defining Models

A model is a Python class that inherits from `django.db.models.Model`. Each attribute of the model represents a database field. Django automatically creates a database table for each model.

### `myapp/models.py`

```python
from django.db import models

class Question(models.Model):
    question_text = models.CharField(max_length=200)
    pub_date = models.DateTimeField('date published')

    def __str__(self):
        return self.question_text

class Choice(models.Model):
    question = models.ForeignKey(Question, on_delete=models.CASCADE)
    choice_text = models.CharField(max_length=200)
    votes = models.IntegerField(default=0)

    def __str__(self):
        return self.choice_text
```

### Common Field Types

*   `CharField`: For small-to-medium sized strings. Requires `max_length`.
*   `TextField`: For large text fields.
*   `IntegerField`: For integers.
*   `BooleanField`: For true/false values.
*   `DateField`, `DateTimeField`: For dates and datetimes.
*   `ForeignKey`: Defines a many-to-one relationship with another model. `on_delete` specifies behavior when the referenced object is deleted (e.g., `models.CASCADE` deletes all related objects).

## 3. Making and Applying Migrations

After defining or changing your models, you need to tell Django to create or update the database schema.

1.  **Make migrations:** This command creates migration files based on your model changes.

    ```bash
    python manage.py makemigrations myapp
    ```

2.  **Apply migrations:** This command applies the changes defined in the migration files to your database.

    ```bash
    python manage.py migrate
    ```

## 4. Interacting with the ORM (Database API)

You can interact with your models (and thus your database) using the Django shell.

```bash
python manage.py shell
```

### Creating Objects

```python
>>> from myapp.models import Question, Choice
>>> q = Question(question_text="What's up?", pub_date=timezone.now())
>>> q.save()
>>> q.id
1
>>> q.question_text
"What's up?"
```

### Retrieving Objects

*   `Model.objects.all()`: Returns all objects from the model.
*   `Model.objects.get(id=1)`: Returns a single object matching the lookup parameters. Raises `DoesNotExist` if not found.
*   `Model.objects.filter(question_text__startswith='What')`: Filters objects based on lookup parameters.

```python
>>> Question.objects.all()
<QuerySet [<Question: What's up?>]>
>>> Question.objects.get(id=1)
<Question: What's up?>
>>> Question.objects.filter(question_text__contains='up')
<QuerySet [<Question: What's up?>]>
```

### Updating Objects

```python
>>> q = Question.objects.get(id=1)
>>> q.question_text = "What's new?"
>>> q.save()
```

### Deleting Objects

```python
>>> q = Question.objects.get(id=1)
>>> q.delete()
```

### Relationships

Django's ORM handles relationships automatically.

```python
>>> q = Question.objects.get(id=1)
>>> q.choice_set.create(choice_text='Not much', votes=0)
>>> q.choice_set.create(choice_text='The sky', votes=0)
>>> q.choice_set.all()
<QuerySet [<Choice: Not much>, <Choice: The sky>]>
```
