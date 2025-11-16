# This script demonstrates creating a timer with the threading module.
import threading
import time

def my_timer_function():
    print("Timer event triggered!")

timer = threading.Timer(5.0, my_timer_function)
timer.start()

print("Timer started. It will trigger in 5 seconds.")
