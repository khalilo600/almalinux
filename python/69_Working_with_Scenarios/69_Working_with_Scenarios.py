# This script demonstrates reading from a configuration file.
import configparser

config = configparser.ConfigParser()
config['DEFAULT'] = {'ServerAliveInterval': '45',
                     'Compression': 'yes',
                     'CompressionLevel': '9'}
config['example.com'] = {}
config['example.com']['User'] = 'test'

with open('config.ini', 'w') as configfile:
    config.write(configfile)

# Reading the config file
read_config = configparser.ConfigParser()
read_config.read('config.ini')
print(f"User for example.com: {read_config['example.com']['User']}")
