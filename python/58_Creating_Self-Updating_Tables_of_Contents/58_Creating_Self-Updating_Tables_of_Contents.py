# This script demonstrates generating a simple table of contents from a list of topics.

topics = [
    "01_Introduction",
    "02_Getting_Started",
    "03_Advanced_Topics"
]

print("## Table of Contents")
for i, topic in enumerate(topics, 1):
    print(f"{i}. {topic.replace('_', ' ')}")
