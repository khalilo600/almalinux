# This script demonstrates using a more efficient way to sum numbers.

start_time = time.time()

# Using the built-in sum() function is generally faster
total = sum(range(1000000))

end_time = time.time()

print(f"Sum: {total}")
print(f"Time taken: {end_time - start_time} seconds")
