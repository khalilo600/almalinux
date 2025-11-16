# This script demonstrates creating a command-line interface with argparse.
import argparse

parser = argparse.ArgumentParser(description='A simple command-line tool.')
parser.add_argument('--name', default='World', help='A name to greet.')
args = parser.parse_args()

print(f"Hello, {args.name}!")
