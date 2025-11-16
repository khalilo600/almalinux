# This script demonstrates timing code execution for performance measurement.
import time

start_time = time.time()

# Some time-consuming operation
total = 0
for i in range(1000000):
    total += i

end_time = time.time()

print(f"Sum: {total}")
print(f"Time taken: {end_time - start_time} seconds")
