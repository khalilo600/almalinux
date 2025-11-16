# This script demonstrates scheduling tasks with the 'schedule' library.
# You may need to install it first: pip install schedule

try:
    import schedule
    import time

    def job():
        print("A scheduled job is running...")

    schedule.every(5).seconds.do(job)

    print("Starting scheduler... (will run for 10 seconds)")
    start_time = time.time()
    while time.time() - start_time < 10:
        schedule.run_pending()
        time.sleep(1)
except ImportError:
    print("The 'schedule' library is not installed. Please install it using 'pip install schedule'")
